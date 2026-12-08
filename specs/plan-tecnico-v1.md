# Plan técnico v1: portafolio de Francisco Ocaña

- **Basado en:** spec-v1-portafolio.md (v0.3, aprobada)
- **Estado:** borrador v0.2. Sin código ni repositorio todavía.
- **v0.2:** Francisco no puede conectar su GitHub a esta cuenta de Claude, así que trabajamos en **modo manual** (sección 8).

> **Qué es este documento:** la spec dice *qué* hace la web. El plan dice *cómo* se construye y por qué. Las tareas (sección 7) salen de aquí y cada una apunta a criterios de aceptación (CA) de la spec.

## 1. Decisiones técnicas

| Tema | Decisión | Por qué |
|---|---|---|
| Stack | HTML + CSS + JavaScript sin framework, sin npm, sin compilación | Una sola página estática. Menos piezas = más rápida, más segura (RS-6) y entendible. |
| Hosting | GitHub Pages, repo `francisocana.github.io`, rama `main`, carpeta raíz | Publicar es `git push`. El repo público es parte de tu perfil. |
| Idiomas | HTML en español + diccionario `js/i18n.js` con ES y EN, atributo `data-i18n` | Sin JS la página se ve completa en español (RF-5). |
| Estilos | Un solo `css/styles.css` con variables CSS para los colores | Cambiar la paleta es editar 6 líneas. |
| Fuentes | Del sistema (`system-ui` y `ui-monospace`) | Rápido y sin terceros (RS-4). |
| Seguridad | CSP por `<meta>`: `default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'` | Solo se carga lo propio (RS-5). |
| Revisión de calidad | Lighthouse (Chrome DevTools) a mano | Cero dependencias. |

> **Límite honesto:** GitHub Pages no permite cabeceras HTTP propias, y la CSP por `meta` no cubre `frame-ancestors`. Para una página estática sin formularios es un riesgo bajo y se documenta en el README.

## 2. Estructura del repositorio

```
francisocana.github.io/
├── index.html
├── css/styles.css
├── js/i18n.js        ← diccionario ES/EN + lógica del interruptor
├── img/og-preview.png  ← imagen de vista previa (1200x630), sin foto personal
├── specs/
│   ├── spec-v1-portafolio.md
│   └── plan-tecnico-v1.md
├── .gitignore
├── README.md
└── LICENSE (opcional)
```

## 3. Cómo funciona el idioma

1. `index.html` trae todo el texto en español, con `data-i18n="clave"` en cada elemento traducible.
2. `i18n.js` guarda `{ es: {...}, en: {...} }`.
3. Al cargar: lee `localStorage.lang`; si no existe, usa español (no se adivina por navegador, para que la v1 sea predecible).
4. Al pulsar ES/EN: reemplaza textos, cambia `document.documentElement.lang`, guarda la elección y marca el botón activo (`aria-pressed`).
5. Los textos se insertan con `textContent`, nunca `innerHTML` (evita inyección).

## 4. Estructura de la página

Orden de la spec (sección 4): encabezado fijo, presentación, formación, experiencia y proyecto, aprendiendo, habilidades blandas, contacto, pie. Cada sección es `<section id="...">` con un `<h2>`. Un solo `<h1>` (el nombre). Enlaces externos con `rel="noopener noreferrer"`.

Contacto en v1: LinkedIn y GitHub. El correo se agrega cuando exista, con una línea de HTML y una clave de traducción.

## 5. Diseño adaptable

- Enfoque *mobile first*: se escribe para 360 px y se amplía con `@media (min-width: 768px)`.
- Contenedor de máximo 960 px, tarjetas en una columna en celular y dos en escritorio.
- Menú: en celular, barra horizontal desplazable bajo el nombre (sin JS ni menú hamburguesa).
- `prefers-reduced-motion`: sin animaciones para quien lo pida. El cursor parpadeante es solo CSS.

## 6. Seguridad y flujo de trabajo

- Antes de crear el repo: **2FA activo en GitHub**.
- Repo público desde el inicio; `.gitignore` con `.env`, `*.pem`, `*.key`, `.DS_Store`.
- Revisión antes de cada `push`: `git diff --staged` y búsqueda de `token|key|password|secret`.
- Ramas: `main` es lo publicado. Cada tarea en una rama corta, y se une a `main` cuando cumple sus criterios. *(Por qué: si algo sale mal, `main` sigue funcionando.)*
- Activar "Enforce HTTPS" en la configuración de Pages.
- Commits pequeños, con mensajes claros (uno por tarea).

## 7. Tareas (cada una cabe en una sesión de 30 minutos o menos)

| # | Tarea | Resultado verificable | Criterios |
|---|---|---|---|
| T0 | Activar 2FA en GitHub y crear repo `francisocana.github.io` (Ruta A) con README y `/specs`; instalar Git y VS Code | Repo público con las dos specs | CA-8 |
| T1 | `index.html` mínimo: nombre, una frase, enlaces a LinkedIn y GitHub. Activar Pages | URL pública abre por HTTPS | CA-1, CA-7 |
| T2 | Todas las secciones con texto en español | Contenido completo, sin estilo | CA-2 |
| T3 | `styles.css`: paleta oscura, tipografía, tarjetas | Se ve con el estilo de la spec | CA-5 |
| T4 | Diseño adaptable y menú | Sin desplazamiento horizontal a 360 px | CA-5 |
| T5 | `i18n.js`: inglés + interruptor + memoria + `lang` | Todo cambia sin recargar | CA-3, CA-4 |
| T6 | CSP, Open Graph, `title`, `description`, favicon | Vista previa en LinkedIn; sin recursos externos | CA-10, CA-12 |
| T7 | Accesibilidad y Lighthouse, ajustes | 90 o más en las cuatro categorías | CA-6 |
| T8 | Revisión final: privacidad, enlaces, secretos | Lista de criterios completa | CA-7 a CA-11 |
| T9 | Agregar correo, TryHackMe y enlace al repo de Harbor & Bean cuando existan | Contactos y enlaces actualizados | (pendientes) |

La primera versión publicada ocurre en **T1**: desde el primer día hay algo en línea.

## 8. Cómo trabajamos cada tarea (modo manual)

Claude no tiene acceso a la cuenta de GitHub de Francisco (la cuenta de Claude es de otra persona). Por eso Claude **prepara los archivos** y Francisco **los sube él mismo**. Esto además es mejor para aprender y para la seguridad: las credenciales de GitHub de Francisco nunca pasan por esta cuenta.

Cada tarea se entrega así:
1. **Archivos listos para copiar:** el contenido completo, en bloques de código con el nombre del archivo.
2. **Pasos exactos**, en una de dos rutas:
   - **Ruta A (web de GitHub, sin instalar nada):** crear/editar archivos con "Add file > Create new file" o "Upload files" y confirmar el commit. Sirve para T0 a T2.
   - **Ruta B (git en su computadora):** `git clone`, copiar archivos, `git add`, `git commit`, `git push`. Recomendada desde T3, porque permite probar la página en local antes de publicar, y porque es la herramienta que usará en cualquier trabajo.
3. **El porqué** de cada paso en una o dos líneas.
4. **Cómo comprobarlo:** qué abrir y qué debe verse (el criterio de la spec).
5. Francisco avisa el resultado (o pega el error) y seguimos con la siguiente tarea.

Reglas de seguridad de este modo:
- Francisco **no comparte** contraseñas, códigos 2FA ni tokens con Claude, nunca.
- Para git, usa inicio de sesión con el navegador (Git Credential Manager) o una llave SSH propia; el token nunca se pega en un chat.
- Si Francisco quiere que Claude revise lo subido, basta pegar el contenido del archivo o el enlace público del repo.

Paso extra al inicio (T0): instalar Git y VS Code en su ThinkPad, y comprobar `git --version`. Si no puede instalar, la Ruta A cubre todo.

## 9. Riesgos

| Riesgo | Mitigación |
|---|---|
| Información personal se cuela al repo o a la web | Revisión en T8 y antes de cada push |
| Traducción EN con errores | Francisco la revisa en voz alta; texto corto y simple |
| Poco tiempo por la universidad | Tareas de 30 min; T1 ya deja algo publicado |
| El nombre `francisocana.github.io` ya está en uso | Verificar en T0; alternativa: repo `portafolio` con URL `francisocana.github.io/portafolio` |
