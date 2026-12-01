"use strict";

const CLAVES = {
  tema: "hidratacion:tema",
  usuario: "hidratacion:usuario",
  historial: "hidratacion:historial"
};
const MAX_HISTORIAL = 5;
const LITROS_VASO_LLENO = 5; 

const climas = [
  { valor: "tropical", texto: "Tropical", extra: 0.6 },
  { valor: "seco", texto: "Seco", extra: 0.5 },
  { valor: "templado", texto: "Templado", extra: 0 },
  { valor: "continental", texto: "Continental", extra: 0.2 },
  { valor: "polar", texto: "Polar", extra: 0.1 }
];

/* ---------- Utilidades ---------- */

const porId = (id) => document.getElementById(id);

/* Crea un elemento con texto y clase opcionales. */
function crear(etiqueta, texto = "", clase = "") {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  elemento.className = clase;
  return elemento;
}

/* Quita y vuelve a poner una clase para repetir su animación CSS. */
function reiniciarAnimacion(elemento, clase) {
  elemento.classList.remove(clase);
  void elemento.offsetWidth; // fuerza al navegador a recalcular el estilo
  elemento.classList.add(clase);
}

/* localStorage con try/catch por si el navegador lo bloquea. */
const almacen = {
  leer(clave, porDefecto) {
    try {
      return JSON.parse(localStorage.getItem(clave)) ?? porDefecto;
    } catch {
      return porDefecto;
    }
  },
  guardar(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      // Si está bloqueado, la web sigue funcionando sin guardar
    }
  }
};

/* ---------- Validación ---------- */

/* Pone o quita el mensaje de error junto al campo (el aviso es
   el elemento que va justo después del input en el HTML). */
function marcarCampo(input, mensaje = "") {
  input.nextElementSibling.textContent = mensaje;
  input.classList.remove("invalido");
  if (mensaje !== "") {
    reiniciarAnimacion(input, "invalido");
  }
}

/* Devuelve el mensaje de error de un input, o "" si es correcto. */
function obtenerError(input) {
  const texto = input.value.trim();

  if (texto === "") {
    return "Este campo es obligatorio.";
  }
  if (input.type === "number") {
    const numero = Number(texto);
    if (numero < Number(input.min)) {
      return `Mínimo permitido: ${input.min}.`;
    }
    if (numero > Number(input.max)) {
      return `Máximo permitido: ${input.max}.`;
    }
  }
  return "";
}

/* Valida todos los inputs del formulario. Si hay algún error devuelve
   null; si no, un objeto con los valores: { peso: 70, ejercicio: 30 }. */
function validarFormulario(formulario) {
  const valores = {};
  let correcto = true;

  for (const input of formulario.querySelectorAll("input")) {
    const error = obtenerError(input);
    marcarCampo(input, error);

    if (error === "") {
      valores[input.name] = input.type === "number" ? Number(input.value) : input.value.trim();
    } else {
      correcto = false;
    }
  }
  return correcto ? valores : null;
}

/* ---------- Cálculo ---------- */

/* Litros diarios: 35 ml por kg, 0,35 L por cada 30 min de ejercicio
   y un extra según el clima. */
function calcularAgua(peso, ejercicio, extraClima) {
  return peso * 0.035 + (ejercicio / 30) * 0.35 + extraClima;
}

/* ---------- Modo oscuro ---------- */

function configurarModoOscuro() {
  const boton = porId("modo");
  if (!boton) {
    return;
  }

  /* Aplica el modo al body y actualiza el botón. */
  function aplicarModo(oscuro) {
    document.body.classList.toggle("oscuro", oscuro);
    boton.setAttribute("aria-pressed", String(oscuro));
    boton.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  }

  aplicarModo(almacen.leer(CLAVES.tema, false));

  boton.addEventListener("click", () => {
    const oscuro = !document.body.classList.contains("oscuro");
    aplicarModo(oscuro);
    almacen.guardar(CLAVES.tema, oscuro);
  });
}

/* ---------- Identidad y saludo ---------- */

function configurarIdentidad() {
  const formulario = porId("formularioidentidad");
  if (!formulario) {
    return;
  }

  const inputNombre = porId("nombre");
  const inputApellido = porId("apellido");
  const paso = porId("paso");
  const dependientes = [porId("bloqueapellido"), porId("botonsaludo")];

  /* Muestra el apellido y el botón en cuanto hay nombre escrito. */
  function mostrarApellido() {
    const hayNombre = inputNombre.value.trim() !== "";
    for (const elemento of dependientes) {
      elemento.classList.toggle("oculto", !hayNombre);
      elemento.classList.toggle("visible", hayNombre);
    }
  }

  // Si ya se usó la web, se rellenan los datos guardados
  const usuario = almacen.leer(CLAVES.usuario, null);
  if (usuario) {
    inputNombre.value = usuario.nombre;
    inputApellido.value = usuario.apellido;
    mostrarApellido();
  }

  // Un solo listener para todos los inputs (delegación de eventos)
  formulario.addEventListener("input", ({ target }) => {
    marcarCampo(target);
    if (target === inputNombre) {
      mostrarApellido();
    }
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valores = validarFormulario(formulario);
    if (valores === null) {
      return;
    }

    almacen.guardar(CLAVES.usuario, valores);
    porId("saludo").textContent = `Hola ${valores.nombre} ${valores.apellido}`;
    paso.classList.remove("oculto");
    reiniciarAnimacion(paso, "visible");
  });
}

/* ---------- Calculadora ---------- */

/* Genera la lista del historial con createElement. */
function pintarHistorial(lista, historial) {
  if (historial.length === 0) {
    lista.replaceChildren(crear("li", "Todavía no has calculado nada.", "vacio"));
    return;
  }

  const items = historial.map(({ litros, peso, ejercicio, clima }) => {
    const item = crear("li");
    item.append(
      crear("strong", `${litros.toFixed(2)} L/día`),
      crear("span", `${peso} kg · ${ejercicio} min · ${clima}`)
    );
    return item;
  });
  lista.replaceChildren(...items);
}

function configurarCalculadora() {
  const formulario = porId("formularioagua");
  if (!formulario) {
    return;
  }

  const selectorClima = porId("clima");
  const salida = porId("salida");
  const agua = porId("agua");
  const lista = porId("historial");
  const historial = almacen.leer(CLAVES.historial, []);

  /* Guarda el historial y vuelve a pintarlo. */
  function actualizarHistorial() {
    almacen.guardar(CLAVES.historial, historial);
    pintarHistorial(lista, historial);
  }

  // Opciones del selector generadas desde el array de climas
  selectorClima.append(
    ...climas.map(({ valor, texto }) => {
      const opcion = crear("option", texto);
      opcion.value = valor;
      return opcion;
    })
  );
  pintarHistorial(lista, historial);

  formulario.addEventListener("input", ({ target }) => {
    if (target.matches("input")) {
      marcarCampo(target);
    }
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valores = validarFormulario(formulario);
    if (valores === null) {
      salida.textContent = "Revisa los campos marcados en rojo.";
      return;
    }

    const { peso, ejercicio } = valores;
    const clima = climas.find(({ valor }) => valor === selectorClima.value);
    const litros = calcularAgua(peso, ejercicio, clima.extra);

    salida.textContent = `Consumo sugerido: ${litros.toFixed(2)} litros/día`;
    reiniciarAnimacion(salida, "actualizada");

    agua.style.setProperty("--nivel", Math.min((litros / LITROS_VASO_LLENO) * 100, 100));
    agua.classList.add("lleno");

    historial.unshift({ litros, peso, ejercicio, clima: clima.texto });
    historial.splice(MAX_HISTORIAL); // se queda solo con los últimos
    actualizarHistorial();
  });

  porId("borrarhistorial").addEventListener("click", () => {
    historial.length = 0;
    actualizarHistorial();
  });
}

/* ---------- Arranque ---------- */

document.addEventListener("DOMContentLoaded", () => {
  configurarModoOscuro();
  configurarIdentidad();
  configurarCalculadora();
});
