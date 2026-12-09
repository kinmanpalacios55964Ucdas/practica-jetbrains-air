# Práctica: Integración de JetBrains Air en el Flujo de Desarrollo Frontend

**Autor:** Kinman Palacios (`kinmanpalacios55964Ucdas`)  
**Rama de trabajo:** `feature/air-dark-mode`  
**Stack:** React + Vite | IntelliJ IDEA + JetBrains Air (GitHub Copilot ACP)

---

## 1. Comparación entre la solución sugerida por el agente y las convenciones del proyecto
A partir de un proyecto base creado con Vite y React (`practica-jetbrains-air`), el agente conectado en JetBrains Air indexó automáticamente la estructura de carpetas sin requerir rutas manuales, ubicando `src/components/ThemeNavigation.jsx`, `src/styles/ThemeNavigation.css` y `src/App.jsx`. En la primera iteración, el agente implementó la lógica de cambio de tema con persistencia en `localStorage`, detección de preferencia del sistema y el atributo de accesibilidad `aria-pressed`, además de ejecutar `npm run build` y `npm run lint` para validar el código. Posteriormente, mediante la interfaz de revisión de código (*Diff Review* / *Code Review*) y los comentarios en línea sobre `ThemeNavigation.css`, se solicitó migrar los valores estáticos a variables CSS personalizadas (`--surface-bg`, `--text-primary`, `--border-subtle`) e incorporar transiciones suaves de `0.2s`, logrando una integración limpia, modular y alineada con las convenciones de estilos del proyecto.

## 2. Consumo aproximado de recursos y créditos de la sesión
La sesión completa en JetBrains Air —que abarcó la indexación inicial de 7 archivos del repositorio, la creación de los componentes y estilos (`+106 -18` líneas), la ejecución automática de compilación/linting y la iteración de refinamiento tras el comentario en el *diff*— tuvo un tiempo activo de trabajo del agente de **7 minutos y 52 segundos** (6m 20s en la generación inicial y 1m 32s en la refactorización CSS), consumiendo aproximadamente **15.000 tokens** dentro de la cuota gratuita de GitHub Copilot Free sin requerir consumo adicional de créditos pagos.

## 3. Reflexión crítica: JetBrains Air vs. asistentes de chat desacoplados
A diferencia de un asistente de chat tradicional en el navegador —donde el desarrollador debe copiar el contexto manualmente y pegar fragmentos de código con riesgo de romper importaciones o perder sincronización con Git—, JetBrains Air opera integrado directamente sobre el árbol de archivos y el historial de Git del IDE. Su mayor ventaja radica en el flujo de **revisión contextual (*Code Review / Diff*) con comentarios en línea**, que permite auditar cambios archivo por archivo y solicitar correcciones puntuales antes de confirmar un *commit* en la rama `feature/air-dark-mode`. Como limitación, exige configurar adecuadamente los proveedores/agentes en la primera sesión y mantener supervisión humana sobre los permisos de ejecución de comandos y la arquitectura CSS para evitar estilos redundantes.

