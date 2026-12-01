<div align="center">
# 💧 Hidratación diaria estimada
 
**Calcula cuánta agua te conviene beber al día según tu peso, tu ejercicio y el clima.**
 
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-publicado-0e7c9b?style=for-the-badge&logo=github&logoColor=white)
 
### [🌐 Ver la web en directo](https://ndongandemejesusmanuel01-cyber.github.io/calculadora-hidrataci-n-/)
 
<img src="capturas/Captura de pantalla 2026-12-01 183425.png" alt="Captura de la calculadora de hidratación" width="720">
</div>
---
 
## 📖 Sobre el proyecto
 
Práctica de la **UD8 · Diseño de Interfaces Web** (2º DAW). La página deja de ser un documento que solo se lee y pasa a ser una interfaz que responde a lo que hace la persona usuaria.
 
## ✨ Funcionalidades
 
- 👋 **Saludo personalizado:** el apellido aparece al escribir el nombre.
- 🧮 **Cálculo de hidratación** con peso, minutos de ejercicio y clima.
- 🥛 **Vaso animado** que se llena según el resultado.
- 🕘 **Historial** de los últimos 5 cálculos, con botón para borrarlo.
- 🌙 **Modo oscuro** accesible con `aria-pressed`.
- 💾 **Datos guardados** con `localStorage` (modo, nombre e historial).
- ✅ **Formularios validados** con JavaScript, con el error junto a cada campo (`aria-live`).
## 🧪 Fórmula
 
```text
litros = peso × 0,035 + (minutos de ejercicio ÷ 30) × 0,35 + extra del clima
```
 
| Clima | Extra (litros) |
|:------|:--------------:|
| 🌴 Tropical | +0,6 |
| 🏜️ Seco | +0,5 |
| 🌤️ Templado | 0 |
| 🍂 Continental | +0,2 |
| ❄️ Polar | +0,1 |
 
> ⚠️ Es una estimación orientativa y no sustituye una valoración médica.
 
## 🛠️ Tecnologías
 
| Tecnología | Uso |
|:-----------|:----|
| **HTML5** | 2 páginas enlazadas, semántico, con `viewport` |
| **CSS3** | Mobile first, variables, modo oscuro y animaciones con clases |
| **JavaScript** | Propio y sin librerías (`js/main.js` con `defer`) |
 
## 📁 Estructura
 
```text
├── index.html        Calculadora
├── diseno.html       Documento de diseño
├── css/
│   └── estilos.css
├── js/
│   └── main.js
├── capturas/         Imágenes del README
└── README.md
```
 
## 🚀 Cómo usarlo en local
 
1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador. No necesita instalar nada.
## 👤 Autor
 
**Jesús Manuel Ndong** · Proyecto de la UD8, Diseño de Interfaces Web.
 
