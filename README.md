# Multi-Step Form — Formulario por Pasos con HTML, CSS y JavaScript

Este proyecto es un **formulario multi-paso (wizard)** desarrollado con **HTML, CSS y JavaScript puro**, sin frameworks ni librerías externas.  
Permite dividir un formulario en varios pasos, mostrando el progreso visualmente y mejorando la experiencia del usuario.

Es ideal como base para **formularios de registro**, **onboarding**, **checkout** o **procesos guiados**.

## Funcionalidades principales

- Formulario dividido en **3 pasos**
- **Indicador de progreso visual** (steps)
- Navegación entre pasos (Siguiente / Atrás)
- Animaciones suaves entre secciones
- Validación básica de campos HTML
- Diseño moderno y minimalista
- Totalmente responsive
- Sin dependencias externas

## Estructura del proyecto

```
.
├── index.html      # Estructura del formulario y los pasos
├── styles.css      # Diseño, animaciones y responsive
└── script.js       # Lógica de navegación y progreso
```

## Descripción de los archivos

### index.html

Define la estructura del formulario:

- Contenedor principal
- Barra de progreso con pasos numerados
- Secciones del formulario separadas por pasos
- Botones de navegación (Siguiente / Atrás / Finalizar)

Cada paso se muestra u oculta dinámicamente según el estado actual.

### styles.css

Encargado de todo el diseño visual:

- Variables CSS para colores y tema
- Estilos del formulario y los inputs
- Barra de progreso con estados activos
- Animaciones de transición entre pasos
- Diseño responsive para móviles

### script.js

Controla la lógica del formulario:

- Manejo del paso actual
- Activación y desactivación de secciones
- Actualización del progreso visual
- Eventos de botones “Siguiente” y “Atrás”

Todo el comportamiento se maneja con JavaScript puro.

## Cómo usar el proyecto

1. Descarga o clona el repositorio
2. Abre el archivo **index.html** en tu navegador
3. Navega entre los pasos del formulario

No requiere servidor ni configuración adicional.

## Objetivo del proyecto

Este proyecto está pensado como:

- Ejemplo práctico de formulario multi-paso
- Base reutilizable para proyectos reales
- Práctica de UI/UX con JavaScript
- Contenido educativo para frontend

## Licencia

Este proyecto utiliza la licencia **MIT**.
