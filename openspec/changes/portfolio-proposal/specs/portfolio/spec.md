# Portfolio Juan Ignacio Aguirre - Specification

## Purpose

Este documento especifica los requisitos funcionales y no funcionales del portfolio personal de Juan Ignacio Aguirre. El portfolio sirve como carta de presentación técnica y herramienta de adquisición de clientes/empleo, orientado a CTOs y founders que buscan resultados de negocio.

---

## ADDED Requirements

---

### Domain: UI/UX

---

#### Requirement: Hero Section

El portfolio DEBE mostrar una sección hero prominente que incluya:
- Nombre completo: "Juan Ignacio Aguirre"
- Tagline: "Full-Stack Developer. Results First."
- Foto de perfil circular con borde accent
- Botón CTA hacia sección de contacto

**El diseño DEBE ser el primer elemento visible al cargar la página sin scroll.**

##### Scenario: Visualización de Hero

- GIVEN El usuario accede a la página principal
- WHEN La página termina de cargar
- THEN El hero es visible inmediatamente sin necesidad de scroll
- AND El nombre es legible como heading principal (H1)
- AND La tagline aparece debajo del nombre
- AND La foto está posicionada estratégicamente (lateral en desktop, superior en mobile)

##### Scenario: Responsive Hero

- GIVEN El usuario accede desde un dispositivo móvil (320px-767px)
- WHEN La página carga
- THEN La foto aparece centrada arriba del nombre
- AND El layout es vertical (stacked)
- AND El texto es legible sin zoom

- GIVEN El usuario accede desde desktop (768px+)
- WHEN La página carga
- THEN La foto aparece al lado del contenido
- AND El layout es horizontal (side-by-side)

---

#### Requirement: About Section

El portfolio DEBE incluir una sección "Sobre mí" que contenga:
- Bio de 2-3 párrafos enfocada en valor de negocio
- Estadísticas clave (años de experiencia, proyectos completados)
- Referencias a logros específicos mencionados en el CV

**El contenido DEBE estar orientado a resultados, no solo a lista de tecnologías.**

##### Scenario: Contenido de About

- GIVEN El usuario está en la sección About
- WHEN Lee el contenido
- THEN Ve métricas concretas (ej: "Backend completo para equipo de 4 personas")
- AND Reconoce el valor de negocio ("procesó X requests/día")
- AND No ve solo listas de tecnologías

---

#### Requirement: Projects Section

El portfolio DEBE mostrar 4 proyectos destacados en formato de casos de estudio:
1. E-commerce Full-Stack
2. Carpooling Universitario
3. OldLearn (Hackatón 2022)
4. Proyectos Personales

**Cada proyecto DEBE incluir:**
- Nombre del proyecto
- Stack tecnológico usado
- Descripción del problema/solución
- Métricas de resultado o impacto
- Link de verificación (cuando aplique, ej: link de OldLearn)

##### Scenario: Caso de Estudio E-commerce

- GIVEN El usuario ve el proyecto E-commerce
- THEN Verá: "E-commerce Full-Stack"
- AND "React | Spring Boot | PostgreSQL | JWT"
- AND "Backend completo en equipo de 4 personas"
- AND "6+ endpoints REST diseñados"
- AND Descripción del impacto en el negocio

##### Scenario: Caso de Estudio OldLearn

- GIVEN El usuario ve el proyecto OldLearn
- THEN Verá: "OldLearn"
- AND "Hackatón 2022 - Acindar ArcelorMittal"
- AND Descripción: app educativa para adultos mayores
- AND Link de validación a fuente externa

##### Scenario: Grid de Proyectos

- GIVEN El usuario está en desktop
- WHEN Ve la sección de proyectos
- THEN Los proyectos se muestran en grid 2x2
- AND Cada card tiene hover effect (scale + shadow)

- GIVEN El usuario está en móvil
- WHEN Ve la sección de proyectos
- THEN Los proyectos se muestran en columna vertical
- AND Cada card ocupa 100% del ancho

---

#### Requirement: Skills Section

El portfolio DEBE mostrar las habilidades técnicas en formato visual categorizado:

**Categorías:**
- Frontend: React, Angular, TypeScript, JavaScript, HTML, CSS
- Backend: Spring Boot, Node.js, Go, Python
- Databases: PostgreSQL, MongoDB, SQLite
- DevOps/Tools: Git, Docker, CI/CD, APIs REST

**Presentación NO DEBE ser lista aburrida de bullets. DEBE ser visual con iconos o badges.**

##### Scenario: Visualización de Skills

- GIVEN El usuario ve la sección Skills
- WHEN Lee las categorías
- THEN Ve las tecnologías agrupadas lógicamente
- AND Cada tecnología tiene representacion visual (badge, chip, o icono)
- AND No ve bullet points simples

---

#### Requirement: Experience Section

El portfolio DEBE mostrar un timeline de experiencia laboral/académica con:
- Rol/Título
- Empresa/Institución
- Período
- Logros medibles (achievements)

##### Scenario: Timeline de Experiencia

- GIVEN El usuario ve la sección Experiencia
- THEN Ve los roles ordenados cronológicamente (más reciente primero)
- AND Cada entrada incluye métricas de achievements
- AND Las fechas son claras

---

#### Requirement: Contact Section

El portfolio DEBE incluir sección de contacto con:
- Links a LinkedIn (perfil de Juan)
- Link a GitHub
- Email directo (mostrar email, no formulario)
- Botón de descarga de CV (ES/EN)

**Los links DEBEN abrir en nueva pestaña.**

##### Scenario: Opciones de Contacto

- GIVEN El usuario está en la sección Contacto
- WHEN Ve las opciones disponibles
- THEN Ve: LinkedIn, GitHub, Email, Descargar CV (ES), Descargar CV (EN)
- AND Cada opción es un botón o link clickeable
- AND LinkedIn y GitHub abren en nueva pestaña

##### Scenario: Descarga de CV

- GIVEN El usuario hace click en "Descargar CV"
- WHEN El sitio tiene ambos idiomas
- THEN El usuario puede elegir ES o EN
- AND El PDF se descarga directamente

---

### Domain: i18n (Internationalization)

---

#### Requirement: Toggle de Idioma

El portfolio DEBE soportar español (ES) e inglés (EN) con toggle visible en el header.

**El idioma DEBE persistirse en localStorage para visitas recurrentes.**

##### Scenario: Cambio de Idioma

- GIVEN El usuario está en la página
- WHEN Hace click en el toggle de idioma
- THEN El contenido cambia inmediatamente a otro idioma
- AND El toggle refleja el idioma activo
- AND No hay recarga de página

##### Scenario: Persistencia de Idioma

- GIVEN El usuario selecciona idioma inglés
- WHEN Recarga la página o vuelve en otra sesión
- THEN El sitio aparece en inglés automáticamente
- AND No vuelve al idioma por defecto

##### Scenario: Idioma por Defecto

- GIVEN El usuario visita por primera vez
- WHEN No hay preferencia guardada en localStorage
- THEN El sitio muestra español por defecto

---

#### Requirement: Contenido Traducido

El portfolio DEBE tener TODOS los textos traducibles:
- Navegación (Header)
- Hero (tagline, CTA)
- About (bio)
- Projects (descripciones)
- Skills (labels de categorías)
- Experience (labels)
- Contact (textos, labels de botones)
- Footer

**Los textos NO TRADUCIBLES incluyen:**
- Nombres de tecnologías (React, PostgreSQL, etc.)
- Links externos

##### Scenario: Completitud de Traducción

- GIVEN El usuario cambia a inglés
- WHEN Navega por toda la página
- THEN No encuentra textos en español mezclados con inglés
- AND Los textos de UI están completamente traducidos

---

### Domain: SEO

---

#### Requirement: Meta Tags

El portfolio DEBE incluir meta tags optimizados para SEO:

**Tags requeridos:**
- Title: "Juan Ignacio Aguirre | Full-Stack Developer"
- Description: Meta description orientanda a resultados
- Open Graph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags
- Canonical URL

##### Scenario: Meta Tags Presentes

- GIVEN Un bot de búsqueda indexa la página
- WHEN Lee el HTML
- THEN Encuentra todos los meta tags requeridos
- AND El title es descriptivo y único
- AND La description tiene 150-160 caracteres

---

### Domain: Performance

---

#### Requirement: Lighthouse Score

El portfolio DEBE cumplir con los siguientes scores en Lighthouse:
- Performance: ≥ 90
- Accessibility: ≥ 90
- Best Practices: ≥ 90
- SEO: ≥ 90

##### Scenario: Optimización de Imágenes

- GIVEN El usuario carga la página con conexión 3G
- WHEN La imagen de perfil se carga
- THEN La imagen está optimizada (WebP o JPEG comprimido)
- AND Lazy loading está aplicado
- AND No causa Largest Contentful Paint (LCP) > 2.5s

##### Scenario: Sin Bloqueo de Render

- GIVEN El usuario accede a la página
- WHEN El navegador parsea el HTML
- THEN Los CSS críticos están inline o preload
- AND No hay render-blocking scripts

---

### Domain: Accessibility

---

#### Requirement: WCAG 2.1 AA

El portfolio DEBE cumplir con WCAG 2.1 nivel AA:

**Requisitos específicos:**
- Contraste de color mínimo 4.5:1 para texto normal
- Navegación por teclado funcional
- Focus visible en todos los elementos interactivos
- Alt text en imágenes
- ARIA labels donde sea necesario

##### Scenario: Navegación por Teclado

- GIVEN El usuario navega usando solo el teclado
- WHEN Tabula por la página
- THEN Todos los elementos interactivos son alcanzables
- AND El foco es visible (borde accent)

##### Scenario: Contraste de Color

- GIVEN El usuario revisa el contraste
- WHEN Lee texto sobre fondos oscuros
- THEN El contraste es mínimo 4.5:1
- AND Botones y elementos interactivos son legibles

---

### Domain: Animaciones

---

#### Requirement: Animaciones Sutiles

El portfolio DEBE incluir animaciones sutiles que demuestren atención al detalle:

**Animaciones permitidas:**
- Fade-in on scroll (Intersection Observer)
- Hover states en cards (scale 1.02 + box-shadow)
- Smooth scroll entre secciones
- Transición en toggle de idioma
- Transición en cambios de color/estado

**Animaciones NO permitidas:**
- Spinners o loaders
- Animaciones distractoras o excesivas
- Parpadeos o movimientos erráticos

##### Scenario: Scroll Animation

- GIVEN El usuario hace scroll por la página
- WHEN una sección entra en el viewport
- THEN Los elementos aparecen con fade-in suave
- AND La animación dura entre 300-500ms
- AND No causa jank o lag

##### Scenario: Hover en Cards

- GIVEN El usuario pasa el mouse sobre una card de proyecto
- WHEN El hover se activa
- THEN La card escala a 1.02
- AND Aparece sombra sutil
- AND La transición es suave (200ms)

---

### Domain: Responsive Design

---

#### Requirement: Breakpoints

El portfolio DEBE ser responsive en los siguientes breakpoints:

| Breakpoint | Ancho | Layout |
|------------|-------|--------|
| Mobile | 320px - 767px | Single column, stacked |
| Tablet | 768px - 1023px | 2 columns donde aplique |
| Desktop | 1024px+ | Full layout, side-by-side |

**El sitio NO DEBE tener scroll horizontal en ningún breakpoint.**

##### Scenario: Mobile Sin Scroll Horizontal

- GIVEN El usuario está en móvil (iPhone SE 375px)
- WHEN Carga la página
- THEN No hay scroll horizontal
- AND Todo el contenido se ajusta al viewport

---

## MODIFIED Requirements

N/A - Proyecto nuevo.

## REMOVED Requirements

N/A - Proyecto nuevo.

---

## Non-Functional Requirements

### Compatibilidad de Browsers
- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)

### Deploy
- Vercel (configuración lista para deploy)
- HTTPS obligatorio
- Redirects 301 para SEO
