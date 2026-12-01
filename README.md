# Hidratación diaria estimada

Práctica de la **UD8 · Diseño de Interfaces Web** (2º DAW). Calculadora que estima los litros de agua que conviene beber al día según el peso, el ejercicio y el clima.

🔗 **Web publicada:** https://ndongandemejesusmanuel01-cyber.github.io/calculadora-hidrataci-n-/

## Qué hace
- Pide nombre y apellido (el apellido aparece al escribir el nombre) y saluda a la persona.
- Calcula los litros diarios con peso, minutos de ejercicio y clima (tropical, seco, templado, continental o polar).
- Muestra el resultado en texto y en un vaso que se llena con una animación.
- Guarda un historial con los últimos 5 cálculos y permite borrarlo.
- Modo oscuro accesible (`aria-pressed`). Recuerda el modo, el nombre y el historial con `localStorage`.
- Formularios validados con JavaScript, con el mensaje de error junto a cada campo (`aria-live`).

## Fórmula
```
litros = peso × 0,035 + (minutos de ejercicio / 30) × 0,35 + extra del clima
```
Extra por clima: tropical +0,6 · seco +0,5 · templado 0 · continental +0,2 · polar +0,1.
Es una estimación orientativa y no sustituye una valoración médica.

## Tecnologías
- HTML5 semántico (2 páginas enlazadas, `viewport`, responsive mobile first).
- CSS con variables, modo oscuro y animaciones activadas por clases (`.visible`, `.invalido`, `.actualizada`).
- JavaScript propio, sin librerías (`js/main.js` con `defer`).

## Estructura
```
index.html      Calculadora
diseno.html     Documento de diseño
css/estilos.css
js/main.js
README.md
```

## Publicación
GitHub Pages: *Settings → Pages → Branch `main` → carpeta `/ (root)`*.
