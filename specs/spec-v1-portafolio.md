# Especificación v1: portafolio personal de Francisco Ocaña

- **Versión del documento:** 0.3 (aprobada por Francisco; 0.2 añadió su rol real en Harbor & Bean, 0.3 corrige "aprendiendo" y soft skills)
- **Fecha:** 2026-12-08
- **Método:** spec-driven development (SDD). Primero se acuerda esta especificación, después se hace el plan técnico, luego las tareas pequeñas y al final el código. Cada tarea se revisa contra los criterios de aceptación de este documento.
- **Estado:** aprobada por Francisco. Todavía no se escribe código; falta el plan técnico.

> **Por qué SDD:** si el "qué" está escrito y aprobado antes de programar, la IA (y tú) tienen una referencia fija. Así evitas que el código se vaya por otro lado y puedes comprobar objetivamente si algo está terminado.

---

## 1. Objetivo

Una página web de una sola página, publicada gratis, que presente a Francisco a personas del sector de ciberseguridad (por ejemplo, la CSO que mencionó un programa de pasantía) y a futuros reclutadores. Debe **complementar** LinkedIn y GitHub, no reemplazarlos.

**Regla de oro del contenido:** solo se muestra lo que Francisco puede demostrar y explicar en una entrevista. Nada inflado.

> **Por qué:** una persona de seguridad va a hacer preguntas. Si algo de la web no lo puedes explicar, te resta credibilidad en vez de sumarla.

## 2. Público y lo que debe lograr

| Quién la visita | Qué debe llevarse en 30 segundos |
|---|---|
| Profesional de ciberseguridad (CSO, líder técnico) | Estudiante de Ciberseguridad con base práctica en desarrollo e IA, con ganas reales de aprender, buscando pasantía. |
| Reclutador | Quién es, qué estudia, qué ha hecho, cómo contactarlo. |

## 3. Datos confirmados

| Campo | Valor | Estado |
|---|---|---|
| Nombre mostrado | Francisco Ocaña | Confirmado |
| LinkedIn | `https://www.linkedin.com/in/francisco-oca%C3%B1a-72a542452` (la "ñ" va codificada en el enlace) | Confirmado, falta probar que abre bien |
| GitHub | `https://github.com/francisocana` | Confirmado |
| Correo de contacto | Correo nuevo, solo para el portafolio | **Pendiente** (ver 3.1). Mientras no exista, el contacto es solo LinkedIn |
| Foto | No en la v1 (decisión de Francisco); se usan iniciales "FO" | Decidido |
| Idiomas | Español (por defecto) e inglés desde la v1 | Confirmado |
| Estilo | Oscuro, grises y negro, minimalista, aire de ciberseguridad | Confirmado (detalles en sección 6) |

### 3.1 Correo: recomendación

**No usar** `francocana3@gmail.com` en la web. **Crear un correo aparte** solo para el portafolio (por ejemplo, algo con tu nombre como `francisco.ocana.<algo>@gmail.com`), con verificación en dos pasos (2FA) activada.

> **Por qué:** un correo publicado en una web pública lo recogen bots de spam y de phishing. Si ese correo es también el de tus bancos, cualquier phishing dirigido apunta directamente a la cuenta que protege tu dinero, y si alguien la compromete puede restablecer contraseñas de todo lo demás. Separar identidades es una práctica básica de ciberseguridad, y además es algo que puedes contar en una entrevista. Gmail es gratis, así que el costo es cero.

### 3.2 Foto: recomendación

Opcional. Si se usa: foto profesional, fondo neutro, comprimida (formato WebP, menos de 100 KB) y **sin metadatos EXIF** (los metadatos pueden incluir la ubicación GPS donde se tomó). Si no se usa, se muestran las iniciales "FO" en un círculo.

> **Por qué:** una foto da confianza y cercanía, pero no es obligatoria. Lo importante si la pones es que no filtre datos (ubicación) y que no haga lenta la página.

## 4. Alcance de la v1

### Dentro
Una sola página con estas secciones, en este orden:

1. **Encabezado fijo:** nombre, enlaces a cada sección, interruptor ES / EN.
2. **Presentación (hero).**
3. **Formación.**
4. **Experiencia y proyecto.**
5. **Lo que estoy aprendiendo.**
6. **Habilidades blandas** (breve).
7. **Contacto.**
8. **Pie de página.**

### Fuera (y por qué)
| Fuera de la v1 | Motivo |
|---|---|
| Negocio de webs y menús QR | Todavía no hay trabajo demostrable. Se agrega cuando exista. |
| Logros, becas, escolta, concursos | Decisión de Francisco. La web se centra en lo técnico. |
| Formulario de contacto | Necesita backend o un servicio externo y atrae spam. LinkedIn y correo bastan. |
| Analítica, cookies, rastreadores | Sin datos de visitantes no hace falta aviso de cookies ni política de privacidad. |
| Blog, animaciones complejas, modo claro | Son mejoras de la v2 (la versión "más interactiva"). |
| Dominio propio | Cuesta dinero. Se puede añadir después sin rehacer nada. |

## 5. Contenido por sección

Los textos son propuestas para editar. Todos existen en español e inglés.

### 5.1 Presentación
- **Título:** Francisco Ocaña
- **Subtítulo ES:** Estudiante de Ingeniería en Ciberseguridad · UDLA, Ecuador
- **Subtítulo EN:** Cybersecurity Engineering Student · UDLA, Ecuador
- **Frase ES:** Me interesan la ciberseguridad, el hacking ético y la IA aplicada al software. Busco mi primera pasantía para aprender en un equipo real.
- **Frase EN:** I'm into cybersecurity, ethical hacking and AI applied to software. I'm looking for my first internship to learn in a real team.
- **Botones:** "Ver proyecto" (baja a la sección 4) y "LinkedIn".

### 5.2 Formación
- Ingeniería en Ciberseguridad, Universidad de las Américas (UDLA), en curso, primer año (2026 hasta hoy).

> **Por qué tan corta:** sin logros, esta sección solo dice dónde estudias. Es suficiente. Lo que te diferencia está en las secciones 4 y 5.

### 5.3 Experiencia y proyecto

**Experiencia práctica (formato propuesto):**
- **Formación práctica en desarrollo de software con IA**, mentoría con un ingeniero de software senior, aprox. 1,5 meses (2026).
- Qué hice: backend, programación asistida por IA, spec-driven development, automatizaciones. *(Francisco: cambiar por 2 o 3 cosas concretas que hiciste con tus manos.)*

> **Por qué "mentoría con un ingeniero senior" y no "con mi tío":** la regla es no mostrar datos de familia. Además, decir "mentoría" es exacto y suena profesional. Si te preguntan en una entrevista, puedes contar los detalles en persona.

**Proyecto: Harbor & Bean Operations Platform**
- **Qué es:** una plataforma de operaciones para una cadena ficticia de cafeterías (caso de estudio): portal de gerentes, panel ejecutivo y gestión de turnos.
- **Stack:** Next.js, React, Clerk (autenticación), Vercel, Claude Code, spec-driven development.
- **Enlace:** demo en `hb-operation.vercel.app`.
- **Mi rol (honesto, confirmado por Francisco):** el proyecto lo lideró y construyó el ingeniero que lo mentoreó (aparece en su web como su proyecto). Francisco observó el proceso completo, ayudó a redactar especificaciones, propuso ideas de distribución y colores de la interfaz, e hizo ajustes pequeños en zonas que no cuadraban.
  - ES: "Colaboré en este proyecto durante mi formación. Ayudé a redactar especificaciones (spec-driven development), propuse la distribución y los colores de algunas pantallas e hice ajustes puntuales en la interfaz. Aprendí de cerca cómo se construye una app real con Next.js, Clerk, Vercel y Claude Code."
  - EN: "I contributed to this project during my training. I helped write specifications (spec-driven development), proposed layout and color ideas for some screens, and made small UI fixes. I saw up close how a real app is built with Next.js, Clerk, Vercel and Claude Code."
  - Etiqueta visible en la tarjeta: **"Colaboración"** (no "Proyecto propio").
- **Condición para publicarlo:** que el autor del proyecto esté de acuerdo en que aparezca en tu web, y que tu descripción coincida con la suya. **Estado:** el autor (mentor de Francisco) le pidió mostrarlo en sus redes, así que hay permiso. Pendiente: que lo agregue como colaborador en el repositorio de GitHub; cuando ocurra, la tarjeta enlaza al repositorio. Mientras tanto, solo enlaza la demo.

> **Por qué tanto cuidado:** quien vea tu web puede abrir la web de tu mentor y ver el mismo proyecto. Si tu texto dice "construí" y la suya también, parece que uno de los dos exagera. Si dices "participé, y mi parte fue esta", queda claro, es verdad y aún así muestra que trabajaste con tecnologías reales.

**Bonus honesto:** esta misma web, hecha con SDD, cuenta como tu primer proyecto propio, con el código público en tu GitHub. Se puede mencionar en una línea: "Este sitio: especificación, código y publicación hechos por mí."

### 5.4 Lo que estoy aprendiendo
Dos tarjetas, solo con lo que es cierto hoy:
1. **Ciberseguridad y hacking ético:** empiezo con TryHackMe (desde diciembre de 2026). Se enlaza el perfil cuando exista y tenga salas completadas; hasta entonces la tarjeta dice solo "Empezando" y no lleva enlace.
2. **Java y desarrollo de software con IA:** aprendiendo Java con apoyo de un ingeniero senior; veo de cerca spec-driven development y Claude Code.

**No aparecen** HTML, CSS ni JavaScript como "aprendiendo" (Francisco no los está estudiando). Esta web se construye con ayuda de IA y se explica en el README; no se vende como habilidad propia de frontend.

> **Por qué:** cada tarjeta se puede defender en una entrevista. Una lista más larga y menos cierta te perjudica más de lo que te ayuda.

### 5.5 Habilidades blandas
Cinco etiquetas cortas (chips), elegidas por Francisco. Cada una necesita una evidencia que él pueda contar; sin evidencia queda solo como etiqueta, sin frase:

| Habilidad | Evidencia que ya existe | Cómo redactarla con honestidad |
|---|---|---|
| Aprendizaje activo | Pasó de cero a trabajar con SDD y Claude Code en pocas semanas; empezó TryHackMe por iniciativa propia | "Aprendo por mi cuenta: en pocas semanas pasé de cero a escribir especificaciones para una app real." |
| Comunicación efectiva | Redactó especificaciones y propuso ideas de distribución y colores | "Convierto ideas en especificaciones claras que otros pueden construir." |
| Adaptabilidad | Combina universidad, horario fijo y aprendizaje nuevo (Java, IA, ciberseguridad) | "Me adapto a temas nuevos y a horarios exigentes." |
| Resolución de problemas | Ajustó zonas de la interfaz que no cuadraban | Solo si Francisco puede dar un ejemplo concreto. Si no, queda como etiqueta. |
| Liderazgo | **Sin evidencia confirmada todavía** | No se escribe frase. Si tiene un ejemplo real (por ejemplo, algo del colegio), lo cuenta él; si no, se quita hasta tenerlo. |

> **Por qué:** "liderazgo" es de las palabras más repetidas en los portafolios y la que más preguntan en entrevistas ("cuéntame una vez que lideraste"). Mejor tener 4 con evidencia que 5 con una floja.

### 5.6 Contacto
- Texto ES: "¿Hablamos? Escríbeme por LinkedIn o por correo." / EN: "Let's talk. Reach me on LinkedIn or by email."
- Enlaces: LinkedIn, correo nuevo (pendiente), GitHub.
- **Nada de** teléfono, WhatsApp, dirección, ciudad exacta, familia, pareja, datos financieros.

### 5.7 Pie de página
"© 2026 Francisco Ocaña" y un enlace al código de esta web en GitHub.

## 6. Estilo visual

| Elemento | Propuesta |
|---|---|
| Fondo | Casi negro, por ejemplo `#0d0f12` |
| Tarjetas | Gris muy oscuro, por ejemplo `#16191e`, borde gris `#262b33` |
| Texto | Principal `#e6e8eb`, secundario `#9aa1ab` |
| Color de acento (uno solo) | Verde "terminal" suave, por ejemplo `#3ddc84`, para enlaces, botones y detalles |
| Tipografía | Fuentes del sistema para el texto; monoespaciada para títulos de sección y etiquetas (aire de terminal, p. ej. `> proyectos`) |
| Detalles cyber | Discretos: un cursor parpadeante en el título, títulos tipo comando. Nada de "lluvia de Matrix" ni efectos que distraigan. |

> **Por qué:** un solo color de acento sobre grises se ve profesional y minimalista. Usar fuentes del sistema (en vez de Google Fonts) hace la página más rápida y evita enviar datos de tus visitantes a un tercero. Los detalles de terminal dan el aire de ciberseguridad sin parecer un disfraz.

## 7. Requisitos funcionales

| ID | Requisito |
|---|---|
| RF-1 | La página carga en español por defecto. |
| RF-2 | El interruptor ES / EN cambia todos los textos visibles sin recargar la página. |
| RF-3 | La elección de idioma se recuerda en la siguiente visita (almacenamiento local del navegador, sin cookies). |
| RF-4 | Al cambiar de idioma, se actualiza el atributo `lang` de la página (lo usan lectores de pantalla y buscadores). |
| RF-5 | Si JavaScript está desactivado, la página se ve completa en español. |
| RF-6 | Los enlaces del encabezado llevan a cada sección con desplazamiento suave. |
| RF-7 | En el celular, el menú se convierte en un menú desplegable o en una barra simple que no tapa el contenido. |
| RF-8 | Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`. |
| RF-9 | Al compartir la URL en LinkedIn o WhatsApp aparece una vista previa con nombre, frase y una imagen (etiquetas Open Graph). |

## 8. Requisitos no funcionales

### Rendimiento y diseño adaptable
- Se ve bien desde 360 px de ancho (celular) hasta escritorio.
- Peso total de la página menor a 500 KB (con foto incluida).
- Lighthouse en modo celular: 90 o más en Rendimiento, Accesibilidad, Buenas prácticas y SEO.

### Accesibilidad
- Contraste de texto según WCAG AA.
- Se puede navegar todo con el teclado y el foco se ve.
- Imágenes con texto alternativo.

### Seguridad y privacidad
| ID | Requisito | Por qué |
|---|---|---|
| RS-1 | Cero secretos (claves, tokens, contraseñas) en el código o en el historial del repositorio. | El repositorio será público; lo que se sube a Git queda en el historial aunque se borre después. |
| RS-2 | 2FA activado en GitHub y en el correo del portafolio. | Si alguien entra a tu GitHub, puede cambiar tu web. |
| RS-3 | HTTPS obligatorio (opción "Enforce HTTPS"). | Evita que alguien modifique la página en el camino. |
| RS-4 | Sin scripts ni recursos de terceros (ni fuentes externas, ni CDNs, ni analítica). | Menos superficie de ataque y cero rastreo de visitantes. |
| RS-5 | Política de seguridad de contenido (CSP) mediante etiqueta `meta`, que solo permita recursos del propio sitio. | Bloquea scripts inyectados. Es una defensa que un profesional de seguridad va a notar. |
| RS-6 | Sin dependencias de npm en la v1. | Sin dependencias no hay nada que revisar ni actualizar por vulnerabilidades. |
| RS-7 | La foto, si existe, sin metadatos EXIF. | Los metadatos pueden revelar ubicación. |
| RS-8 | Ningún dato personal fuera de nombre, carrera, universidad, país, LinkedIn, GitHub y correo del portafolio. | Regla del traspaso. |

## 9. Recomendación técnica

### Stack: HTML + CSS + JavaScript simple, sin framework ni paso de compilación
> **Por qué:** es una sola página con contenido fijo. Un framework (Next.js, React) agregaría cientos de dependencias, un proceso de compilación y cosas que mantener, sin ninguna ventaja aquí. Con HTML, CSS y un poco de JavaScript la página es más rápida, más segura (RS-6) y entiendes cada línea, que es justo lo que quieres aprender. Next.js tiene sentido en la v2 si se vuelve interactiva.

**Idiomas:** el HTML lleva el texto en español; cada texto tiene una etiqueta (`data-i18n="hero.title"`) y un archivo `i18n.js` guarda las traducciones al inglés. El interruptor reemplaza los textos. Así se cumplen RF-2 a RF-5 con unas 30 líneas de JavaScript.

**Estructura propuesta del repositorio:**
```
francisocana.github.io/
├── specs/
│   └── v1-spec.md        ← este documento
├── index.html
├── css/styles.css
├── js/i18n.js
├── img/                  ← foto y vista previa para compartir
└── README.md
```

### Hosting: GitHub Pages (recomendado) frente a Firebase Hosting

| Criterio | GitHub Pages | Firebase Hosting |
|---|---|---|
| Costo | Gratis | Gratis (plan Spark), con límites de transferencia |
| Configuración | Crear un repo y activar Pages | Crear proyecto en Google Cloud, instalar Firebase CLI, `firebase deploy` |
| URL gratis | `francisocana.github.io` | `algo.web.app` |
| Publicar cambios | `git push` y listo | Un comando extra de despliegue |
| HTTPS | Automático | Automático |
| Cabeceras de seguridad propias | No (se suple con CSP en `meta`) | Sí |
| Valor para tu perfil | El código queda visible en tu GitHub: reclutadores ven tu trabajo y tu historial de commits | Ninguno extra |

**Recomendación: GitHub Pages.**
> **Por qué:** es el camino más corto entre "escribí el código" y "está publicado", tiene una URL con tu nombre de usuario y convierte tu GitHub (hoy probablemente vacío) en una muestra de trabajo real. La única desventaja, no poder configurar cabeceras HTTP, se cubre bien con la CSP en `meta` para una página estática. Firebase es buena opción (la usa la web de tu mentor), pero agrega una cuenta de Google Cloud y una herramienta más que no necesitas para la v1.

## 10. Criterios de aceptación

La v1 se acepta cuando todo esto se cumple y se verificó:

- [ ] CA-1: La web está publicada en `https://francisocana.github.io` y abre por HTTPS.
- [ ] CA-2: Tiene las secciones de la sección 4, en ese orden, con el contenido aprobado.
- [ ] CA-3: El interruptor ES / EN cambia todos los textos, recuerda la elección y actualiza `lang`.
- [ ] CA-4: Con JavaScript desactivado, se ve completa en español.
- [ ] CA-5: Se ve bien en un celular real (360 px) y en escritorio, sin desplazamiento horizontal.
- [ ] CA-6: Lighthouse (celular) da 90 o más en las cuatro categorías.
- [ ] CA-7: Los enlaces de LinkedIn, GitHub, correo y demo funcionan (el de LinkedIn probado con la "ñ").
- [ ] CA-8: El repositorio no tiene secretos (revisión manual + búsqueda de palabras como `key`, `token`, `password`).
- [ ] CA-9: No aparece teléfono, dirección, familia ni datos financieros, y el correo publicado no es el de los bancos.
- [ ] CA-10: La página no carga nada de otros dominios (verificado en la pestaña Red del navegador).
- [ ] CA-11: La descripción del proyecto Harbor & Bean dice exactamente cuál fue tu parte y su autor está de acuerdo.
- [ ] CA-12: Al pegar la URL en LinkedIn aparece la vista previa.

## 11. Definición de terminado (v1)

La página está publicada gratis, cumple los criterios de aceptación, se ve bien en el celular, Francisco puede explicar cada línea de su contenido y su código, y la comparte en su LinkedIn.

## 12. Pendientes antes de implementar

| # | Pendiente | Quién | ¿Bloquea empezar? |
|---|---|---|---|
| 1 | Crear el correo del portafolio con 2FA | Francisco | No (se agrega al final; mientras, solo LinkedIn) |
| 2 | Que su mentor lo agregue como colaborador en el repo de Harbor & Bean | Mentor | No (mientras, solo la demo) |
| 3 | Crear perfil de TryHackMe y enlazarlo | Francisco | No (mañana) |
| 4 | Activar 2FA en GitHub | Francisco | **Sí, antes de crear el repositorio** (hoy) |
| 5 | Ejemplo concreto para "Resolución de problemas" y "Liderazgo" (o quitarlas) | Francisco | No |
| 6 | Foto | Francisco | No (decidido: sin foto por ahora) |

**Aprobada por Francisco el 2026-12-08** con los ajustes de esta versión (0.3).

## 13. Siguientes pasos (en sesiones de 30 minutos)

1. Revisar y aprobar esta especificación.
2. Plan técnico corto y lista de tareas (derivados de este documento).
3. Esqueleto: `index.html` con secciones y textos en español, publicado en GitHub Pages. Ya hay algo en línea desde el primer día.
4. Estilos (sección 6) y diseño adaptable.
5. Interruptor de idioma.
6. Seguridad (CSP), Open Graph, revisión con Lighthouse.
7. Verificar criterios de aceptación y compartir en LinkedIn.
