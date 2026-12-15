# UI & Interaction Specification: Bilingual Portfolio (`ES` / `EN`)

> **Location:** `.agents/work/2026-12-15/i18n-es-en/ui-spec.md`

## 1. Design System Token & Primitive Mapping
All visual rules map strictly to existing `@theme` tokens in `src/app/globals.css` and primitives in `src/components/ui/` (zero new colors, zero border-radius deviations, zero nested-card clutter):

| Role | Existing Token / Utility | Value | Usage in This Spec |
| :--- | :--- | :--- | :--- |
| **Canvas** | `bg-background` | `#E0C49F` | Page canvas, `ContactSection`, `ProjectCard` body |
| **Elevated Surface** | `bg-cream` | `#F1E5D1` | Scrolled/open `NavBar`, `AboutSection` bio cell, light mascot bubble |
| **Primary Ink & Border** | `bg-primary` / `text-primary` / `border-primary` | `#2E2910` | `1px` brutalist borders, toggle `:hover` inversion fill, dark sections |
| **Secondary Surface** | `bg-secundary` | `#394E27` | `Footer`, `AboutSection` location/photo cells |
| **Single Brand Accent** | `bg-accent` / `text-accent` / `ring-accent` | `#EB900C` | Primary `CONTACTO`/`CONTACT` CTA fill, active locale underline, `:focus-visible` ring |
| **Monospace Control Type** | `font-mono text-tech-3 tracking-widest` | `JetBrains Mono` (`clamp(0.9rem, 0.5vw + 0.35rem, 0.7rem)`) | `NavBar` links, `ES / EN` toggle, `CONTACTO` CTA, metadata labels |
| **Primitives Reused** | `Button`, `Container`, `SmartLink`, `TechBadge`, `SvgMascot` | `src/components/ui/*` | All section CTAs, smooth-scroll anchors, stack badges, localized mascot bubbles |

---

## 2. Information Architecture & `NavBar` Switcher Blueprint

### 2.1 Unified Single-Button Architecture (`ponytail`)
Place **one** `<button type="button">` inside the `NavBar` top frame (`src/components/layout/NavBar.tsx`), positioned between the desktop `<nav>` links and the desktop `CONTACTO` `SmartLink` (which puts it immediately to the left of the mobile hamburger `<button>` when `<md` hides `<nav>` and the desktop CTA).
- **Why one top-bar cell across Desktop & Mobile:**
  1. **1-Tap Mobile Discoverability:** English-speaking mobile visitors immediately see `ES/EN` in the top header bar upon landing without guessing to open a collapsed hamburger menu.
  2. **Persistent While Mobile Menu Is Open:** Because the top header frame stays visible above the mobile dropdown, visitors can also switch languages while the dropdown is open.
  3. **Single Primary CTA Compliance:** `CONTACTO` / `CONTACT` (`bg-accent`) remains the sole accent-filled CTA in both the desktop bar and mobile dropdown.
  4. **Cognitive Density Compliance:** Desktop header holds `2 nav links + 1 language toggle + 1 primary CTA = 4 items` (well below the 5–7 item cap).

### 2.2 Desktop Layout (`>= 768px` / `md+`)
```text
+-----------------------------------------------------------------------------------+
| [Logo] Jeisi Rosales          [ PROYECTOS ]   [ SOBRE MÍ ] | ES / EN | CONTACTO ↗ |
+-----------------------------------------------------------------------------------+
                                                             ^border-l ^border-l + bg-accent
```
- **Placement:** Immediately right of `<nav className="hidden md:flex items-center gap-6 px-6 ml-auto">` and immediately left of `<SmartLink href="#contacto" ...>`.
- **Cell Geometry:** Full-height flex cell (`items-stretch` inherited from parent `flex items-stretch justify-between`), `border-l border-primary`, horizontal padding `px-4` (`16px` — 4px/8px grid rhythm).

### 2.3 Mobile Layout (`< 768px`)
```text
Top Bar (>= 360px):
+----------------------------------------------------+
| [Logo] Jeisi Rosales               | ES/EN |  [=]  |
+----------------------------------------------------+
Top Bar (320px - 359px narrow guard):
+----------------------------------------+
| [Logo]                         | ES/EN |  [=]  |
+----------------------------------------+
Open Dropdown (< 768px):
+----------------------------------------------------+
| [ PROJECTS ]                                       |
| [ ABOUT ME ]                                       |
+----------------------------------------------------+
|                   CONTACT ↗  (bg-accent)           |
+----------------------------------------------------+
```
- **Mobile Spacing & `320px` Overflow Guard (Preserving Uncommitted `NavBar.tsx` Tweaks):**
  - Toggle button uses `ml-auto md:ml-0` so it docks flush against the hamburger button's left side on mobile while letting `<nav>` own `ml-auto` on desktop.
  - Toggle horizontal padding: `px-3 md:px-4` (`12px` mobile / `16px` desktop). Inner separator slash uses `mx-0.5 sm:mx-1` so mobile cell width is `~54px` and height matches the `56px` header (`>= 44x44px` WCAG touch target).
  - On ultra-narrow viewports (`< 360px`), hide only the text wordmark `Jeisi Rosales` via `hidden min-[360px]:inline whitespace-nowrap` while keeping the `36x36px` pixel portrait logo visible—guaranteeing zero two-line wrapping or horizontal overflow at `320px`.

### 2.4 Switcher Interactive States & Exact Classes
- **Container `<button type="button">`:**
  `group ml-auto md:ml-0 flex items-center justify-center shrink-0 border-l border-primary px-3 md:px-4 font-mono text-tech-3 tracking-widest cursor-pointer select-none transition-colors duration-150 hover:bg-primary hover:text-cream active:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset`
- **Inner Label Markup (`ES / EN`):**
  - Active code (`locale === "es"` or `locale === "en"`):
    `font-bold text-primary underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent`
  - Slash divider (`/` with `aria-hidden="true"`):
    `mx-0.5 sm:mx-1 text-primary/40 group-hover:text-cream/50`
  - Inactive code:
    `font-normal text-primary/55 group-hover:text-cream/80`

| State | Visual Treatment | Accessibility / Contrast |
| :--- | :--- | :--- |
| **`default` (Selected = `ES`)** | Transparent cell (or `bg-cream` when `NavBar` is solid), `1px` `border-l border-primary`; **`ES`** bold `#2E2910` with `2px` `#EB900C` underline; `/ EN` muted (`55%` `#2E2910`). | Instant active/target recognition without color-alone reliance (weight + underline). |
| **`hover`** | Cell inverts to `bg-primary` (`#2E2910`); active code turns `text-accent` (`#EB900C`); inactive code turns `text-cream/80` (`#F1E5D1`). | Matches mobile menu button & CTA hover language; contrast `> 7:1`. |
| **`focus-visible`** | `2px` inset ring in `accent` (`focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset`). | Never clipped by parent `overflow-hidden`; matches `ProjectCard` focus ring. |
| **`active` (Pressed)** | `active:bg-primary/90` (no `scale-95` on full-height grid cell so `border-l` hairline never detaches from header top/bottom borders). | Immediate tactile press without border tear. |

---

## 3. Layout Stability Rules (ES <-> EN Text Length Deltas)
1. **Invariant Section Anchor IDs:** Keep `id="hero"`, `id="trust"`, `id="proyectos"`, `id="sobre-mi"`, and `id="contacto"` unchanged in both languages so `SmartLink` hash scrolling and bookmarked URLs never break.
2. **`HeroSection` Typewriter & Break Index (`HeroSection.tsx`):**
   - Both `"Jeisi Rosales, Desarrollador Full-Stack"` (`39` chars) and `"Jeisi Rosales, Full-Stack Developer"` (`35` chars) share the exact `14`-character prefix `"Jeisi Rosales,"`, so the existing desktop `<br className="hidden md:block" />` at `i === 14` breaks cleanly after `"Jeisi Rosales,"` in both languages.
   - **No Re-Hiding After Entrance:** Once the initial typewriter finishes (`isComplete === true`), toggling language MUST immediately render the full translated string (`visibleCount = fullText.length`) with the blinking cursor at the end—never re-hiding the bio paragraph, `Button` CTA, social links, or walking mascot. If toggled mid-typing (`!isComplete`), clamp/continue `visibleCount` against the new string length.
3. **`TrustSection` 3-Column Brutalist Grid:** Existing `min-h-[280px] md:min-h-[300px]` and `divide-primary` preserve equal row heights across ES and EN testimonials.
4. **`AboutSection` Metadata `<dl>` & Stack Tabs:** `<dt>` terms use `shrink-0` and `<dd>` values use `text-right`; mobile `tablist` retains `flex-nowrap overflow-x-auto` so tab labels never break the grid.
5. **`ContactForm` Submit Button Fixed Box:** Existing `w-[200px] h-[60px]` comfortably accommodates `"ENVIAR"` / `"ENVIANDO..."` and `"SEND"` / `"SENDING..."` in `text-tech-2 uppercase tracking-widest` with zero width jump.

---

## 4. Complete Bilingual Copy & ARIA Inventory (Zero Placeholders)

### 4.1 Document, `NavBar`, `Footer` & `404`

| Key / Location | Spanish (`es`) | English (`en`) |
| :--- | :--- | :--- |
| `document.title` | `Desarrollador Full Stack, Nueva Esparta \| Jeisi Rosales` | `Full-Stack Developer, Nueva Esparta \| Jeisi Rosales` |
| `NavBar` main `<nav aria-label>` | `Navegación principal` | `Main navigation` |
| `NavBar` link `#proyectos` | `[ PROYECTOS ]` | `[ PROJECTS ]` |
| `NavBar` link `#sobre-mi` | `[ SOBRE MÍ ]` | `[ ABOUT ME ]` |
| `NavBar` primary CTA (`#contacto`) | `CONTACTO` | `CONTACT` |
| `NavBar` language toggle `aria-label` | `Switch language to English` | `Cambiar idioma a Español` |
| `NavBar` mobile menu `aria-label` (closed / open) | `Abrir menú` / `Cerrar menú` | `Open menu` / `Close menu` |
| `Footer` page `<nav aria-label>` | `Navegación de página` | `Page navigation` |
| `Footer` social `<nav aria-label>` | `Redes sociales` | `Social links` |
| `Footer` `FOOTER_NAV` repo label *(if rendered)* | `[ REPOSITORIO ]` | `[ REPOSITORY ]` |
| `Footer` tagline (`\n` line break preserved) | `Hecho con amor, insomnio\ny demasiadas horas frente a la pc.` | `Made with love, insomnia,\nand way too many hours in front of the PC.` |
| `Footer` mascot (`action="work"`) | `Si llegaste hasta aquí significa que te gustó mi trabajo ;)` | `If you made it this far, it means you liked my work ;)` |
| `Footer` copyright | `© {year} Jeisi Rosales. Todos los derechos reservados.` | `© {year} Jeisi Rosales. All rights reserved.` |
| `not-found.tsx` `<h1>` | `SISTEMA NO ENCONTRADO` | `SYSTEM NOT FOUND` |
| `not-found.tsx` `<p>` | `>_ La ruta que intentas consultar no existe en este servidor o el proyecto fue movido.` | `>_ The route you are trying to access does not exist on this server or the project was moved.` |
| `not-found.tsx` primary CTA | `VOLVER AL INICIO` | `BACK TO HOME` |

### 4.2 `HeroSection`, `TrustSection` & `AboutSection`

| Key / Location | Spanish (`es`) | English (`en`) |
| :--- | :--- | :--- |
| `HeroSection` bg `<Image alt>` | `Textura de fondo retro tech` | `Retro-tech background texture` |
| `HeroSection` `<h1 className="sr-only">` | `Desarrollador Full-Stack - LATAM - Venezuela` | `Full-Stack Developer - LATAM - Venezuela` |
| `HeroSection` typewriter `FULL_TEXT` | `Jeisi Rosales, Desarrollador Full-Stack` | `Jeisi Rosales, Full-Stack Developer` |
| `HeroSection` lead paragraph | `Construyo soluciones tecnológicas integrales. Aquí reúno los proyectos donde transformo ideas complejas en código limpio, arquitecturas sólidas y experiencias rápidas.` | `I build end-to-end technological solutions. Here I showcase the projects where I turn complex ideas into clean code, solid architectures, and fast experiences.` |
| `HeroSection` primary CTA | `CONTACTAR` | `GET IN TOUCH` |
| `HeroSection` social links `aria-label` | `Perfil de GitHub` / `Perfil de LinkedIn` | `GitHub profile` / `LinkedIn profile` |
| `HeroSection` mascot (`action="walk"`) | `Hola! Soy JC` | `Hi! I'm JC` |
| `TrustSection` `<h2>` | `INGENIERÍA PENSADA PARA ESCALAR` | `ENGINEERING BUILT TO SCALE` |
| `TrustSection` subtitle | `>_ No creo en webs pesadas ni en plantillas saturadas.` | `>_ I don't believe in bloated websites or cookie-cutter templates.` |
| `TrustSection` Col 1 title | `PROYECTOS EN PRODUCCIÓN` | `PROJECTS IN PRODUCTION` |
| `TrustSection` Col 1 subtext | `Tiendas Online, Software a medida y más...` | `Online Stores, Custom Software, and more...` |
| `TrustSection` Col 2 header / footer | `ELLOS CONFÍAN` / `SÉ PARTE DE ESTA LISTA` | `TRUSTED BY` / `BE PART OF THIS LIST` |
| `TrustSection` Col 3 header | `OPINIONES DE MI TRABAJO` | `CLIENT FEEDBACK` |
| `TestimonialGlitch` empty state | `[ Esperando datos del servidor... ]` | `[ Waiting for server data... ]` |
| Client `quinta-esencia` author | `Carlin, Dueña de Quinta Esencia` | `Carlin, Owner of Quinta Esencia` |
| Client `quinta-esencia` quote | `"Jeisi no entregó una simple tienda, creó un santuario digital para nuestra marca. La integración del carrito directo a nuestro WhatsApp simplificó y multiplicó nuestras ventas."` | `"Jeisi didn't just deliver a store—he created a digital sanctuary for our brand. Direct cart-to-WhatsApp integration simplified and multiplied our sales."` |
| Client `ncn-gimnasios` author | `Ana, co-fundadora de ncn gimnasios` | `Ana, Co-founder of ncn gimnasios` |
| Client `ncn-gimnasios` quote | `"Dejar atrás los registros en Excel cambió nuestra operación diaria. Gracias a este sistema tenemos control absoluto y automatizado de nuestras membresías e inventario."` | `"Leaving Excel spreadsheets behind transformed our daily operations. Thanks to this system, we have complete, automated control over our memberships and inventory."` |
| `AboutSection` Card 01 `<h2>` | `SOBRE MÍ` | `ABOUT ME` |
| `AboutSection` Card 01 bio | `Soy Jeisi Rosales, desarrollador Full-Stack comprometido con entregar software de calidad. Me muevo entre la lógica del sistema y los detalles visuales para construir herramientas claras, rápidas y fáciles de usar.` | `I'm Jeisi Rosales, a Full-Stack developer committed to shipping quality software. I bridge system logic and visual craft to build tools that are clear, fast, and effortless to use.` |
| `AboutSection` Card 02 header | `02 // UBICACIÓN Y HORARIO` | `02 // LOCATION & HOURS` |
| `AboutSection` `<dt>` / `<dd>` Row 1 | `UBICACIÓN` / `Isla de Margarita, VE` | `LOCATION` / `Margarita Island, VE` |
| `AboutSection` `<dt>` / `<dd>` Row 2 | `HORA LOCAL` / `{HH:MM VET}` | `LOCAL TIME` / `{HH:MM VET}` |
| `AboutSection` `<dt>` / `<dd>` Row 3 | `DISPONIBILIDAD` / `Disponible para proyectos` | `AVAILABILITY` / `Available for projects` |
| `AboutSection` `<dt>` / `<dd>` Row 4 | `ENFOQUE` / `Desarrollo web full stack` | `FOCUS` / `Full-stack web development` |
| `AboutSection` Card 04 `tablist aria-label` | `Stack tecnológico` | `Tech stack` |
| Stack tab `frontend` label & copy | `Frontend` — `Interfaces rápidas, claras y adaptadas a cualquier pantalla para que tus usuarios encuentren todo sin esfuerzo.` | `Frontend` — `Fast, clear interfaces tailored to every screen so your users find what they need effortlessly.` |
| Stack tab `datos` label & copy | `Datos y lógica` — `Bases de datos seguras y reglas de negocio ordenadas para que tu información esté siempre protegida y disponible.` | `Data & Logic` — `Secure databases and well-structured business rules so your data stays protected and always available.` |
| Stack tab `infra` label & copy | `Infraestructura` — `Servidores globales con protección automática para que tu proyecto esté en línea todo el tiempo y cargue rápido.` | `Infrastructure` — `Global servers with automated protection so your project stays online around the clock and loads fast.` |
| Stack tab `workflows` label & copy | `Calidad y flujo` — `Pruebas, orden en el código y entregas continuas para que cada mejora salga rápido y sin romper nada.` | `Quality & Workflow` — `Testing, clean code discipline, and continuous delivery so every improvement ships fast without breaking a thing.` |

### 4.3 `ProjectsSection`, `ProjectCard` & `projects.data.ts`

| Key / Location | Spanish (`es`) | English (`en`) |
| :--- | :--- | :--- |
| `ProjectsSection` `<h2>` | `PROYECTOS REALIZADOS` | `FEATURED PROJECTS` |
| `ProjectsSection` record counter | `>_ TOTAL_DE_REGISTROS= +{count}` | `>_ TOTAL_RECORDS= +{count}` |
| `ProjectsSection` empty fallback | `>_ SISTEMA_EN_ESPERA: No hay registros activos.` | `>_ SYSTEM_STANDBY: No active records found.` |
| `ProjectsSection` expand list toggle | `Ver más` / `Ver menos` | `Show more` / `Show less` |
| `ProjectsSection` bottom prompt | `¿Tienes un proyecto en mente? Conversemos sobre cómo hacerlo realidad.` | `Have a project in mind? Let's talk about how to bring it to life.` |
| `ProjectsSection` bottom CTA | `CONTACTAR` | `GET IN TOUCH` |
| `ProjectsSection` mascot (`action="loop"`) | `He ayudado en estos proyectos (o eso me gusta decir)` | `I helped with these projects (or so I like to say)` |
| `ProjectCard` stack heading | `STACK_TECNOLÓGICO` | `TECH_STACK` |
| `ProjectCard` image `alt` | `{title} - captura {n}` | `{title} - screenshot {n}` |
| `ProjectCard` carousel prev / next / dot `aria-label` | `Imagen anterior` / `Siguiente imagen` / `Ir a imagen {n}` | `Previous image` / `Next image` / `Go to image {n}` |
| `ProjectCard` story headers | `Reto` / `Satisfacción` / `Aprendizajes` | `Challenge` / `Outcome` / `Key Learnings` |
| `ProjectCard` action links | `Ver repo` / `Ver en línea` | `View repo` / `View live` |
| **`kairos-center`** title | `Kairos Center` | `Kairos Center` |
| **`kairos-center`** highlights | `Arquitectura Multi-Tenant` · `Motor de Importación de Datos` · `Control de Membresías` · `Reportes Financieros` | `Multi-Tenant Architecture` · `Bulk Data Import Engine` · `Membership Control` · `Financial Reporting` |
| **`kairos-center`** description | `Plataforma multi-tenant diseñada para la gestión centralizada de centros deportivos. Permite el control detallado de membresías, recepción, alertas de vencimiento, distribución de planes y análisis financiero, respaldado por logs de actividad y un sistema robusto de importación masiva de datos.` | `Multi-tenant platform built for centralized sports center management. Delivers fine-grained membership tracking, front-desk check-in, expiration alerts, plan distribution, and financial analytics—backed by activity audit logs and a high-throughput bulk data import engine.` |
| **`kairos-center`** story | **Reto:** `Diseñar toda la lógica del backend para gestionar los estados de las membresías, las alertas de vencimiento y desarrollar el motor de importación de datos masivos sin impactar el rendimiento.`<br>**Satisfacción:** `Lograr desplegar la plataforma a producción y conseguir mi primer cliente oficial respaldado por el software.`<br>**Aprendizajes:** `Comprendí mediante la práctica que aplicar Clean Architecture es estrictamente necesario en proyectos de esta magnitud para asegurar que el código pueda escalar eficientemente.` | **Challenge:** `Designing the backend domain logic to manage membership lifecycles, expiration alerts, and a bulk data import engine without degrading runtime performance.`<br>**Outcome:** `Launching the platform in production and signing my first official commercial client powered by the software.`<br>**Key Learnings:** `Hands-on proof that Clean Architecture is essential at this scale to keep business rules maintainable as the product grows.` |
| **`quinta-esencia`** title | `Quinta Esencia` | `Quinta Esencia` |
| **`quinta-esencia`** highlights | `Headless E-commerce` · `Checkout vía WhatsApp API` · `Gestión de Contenido Dinámico` | `Headless E-commerce` · `WhatsApp API Checkout` · `Dynamic Content Management` |
| **`quinta-esencia`** description | `Desarrollo de un e-commerce headless enfocado en la experiencia del usuario y la narrativa de la marca. Se implementó un flujo de compra sin fricción que compila el carrito y redirige al cliente a WhatsApp para cerrar la venta directamente con los dueños, humanizando el proceso comercial.` | `Headless e-commerce crafted around brand storytelling and a frictionless shopping experience. Compiles the customer's cart and routes checkout straight to WhatsApp to close the sale directly with the owners, keeping the buying journey personal.` |
| **`quinta-esencia`** story | **Reto:** `Diseñar una tienda que no solo venda, sino que eduque sobre los beneficios de cada producto antes del checkout.`<br>**Satisfacción:** `Lograr un embudo de ventas hiper-personalizado a través de WhatsApp.`<br>**Aprendizajes:** `Aprendí a optimizar estrictamente el renderizado de imágenes dinámicas y a implementar configuraciones avanzadas de SEO técnico para garantizar un rendimiento óptimo y mayor visibilidad orgánica.` | **Challenge:** `Designing a storefront that educates visitors on each product's benefits before checkout rather than acting as a bare catalog.`<br>**Outcome:** `Delivering a high-conversion, personalized sales funnel through WhatsApp.`<br>**Key Learnings:** `Mastered dynamic image rendering optimization and advanced technical SEO configuration for fast load times and organic visibility.` |
| **`jeisi-rosales-portfolio`** title | `Mi Portafolio` | `My Portfolio` |
| **`jeisi-rosales-portfolio`** highlights | `Domain-Driven Design` · `Animaciones a 60fps (GPU)` · `Enrutamiento Inteligente (Smart Links)` · `Diseño Brutalista` | `Domain-Driven Design` · `60fps GPU Animations` · `Smart Anchor Routing` · `Brutalist Design` |
| **`jeisi-rosales-portfolio`** description | `Construcción de este portafolio interactivo utilizando Domain-Driven Design (DDD). Cuenta con un sistema de enrutamiento inteligente, animaciones delegadas a la GPU mediante Framer Motion y una base de datos relacional interna para modularizar proyectos y clientes. [ Me quedó espectacular :) ]` | `Interactive developer portfolio structured around Domain-Driven Design (DDD). Features smart anchor routing, GPU-accelerated Framer Motion transitions, and modular internal data relationships linking projects and client proof. [ Turned out great :) ]` |

### 4.4 `ContactSection` & `ContactForm` (Labels, Validation & Mutation Copy)

| Key / Location | Spanish (`es`) | English (`en`) |
| :--- | :--- | :--- |
| `ContactSection` `<h2>` | `[ SOLICITAR_CONEXIÓN ]` | `[ REQUEST_CONNECTION ]` |
| `ContactSection` `<h3>` | `ENCUÉNTRAME EN` | `FIND ME ON` |
| Field `name` `<label htmlFor="contact-name">` | `> Nombre` | `> Name` |
| Field `name` `placeholder` | `Tu nombre` | `Your name` |
| Field `name` error (`min(2)`) | `El nombre debe tener al menos 2 caracteres.` | `Name must be at least 2 characters.` |
| Field `email` `<label htmlFor="contact-email">` | `> Email` | `> Email` |
| Field `email` `placeholder` | `tu.email@dominio.com` | `you@domain.com` |
| Field `email` error (`email()`) | `Por favor, ingresa un correo electrónico válido.` | `Please enter a valid email address.` |
| Field `message` `<label htmlFor="contact-message">` | `> Cuéntame qué tienes en mente...` | `> Tell me what you have in mind...` |
| Field `message` `placeholder` | `¿Qué servicio quieres presupuestar?` | `What project or service would you like to discuss?` |
| Field `message` error (`min(10)`) | `El mensaje debe tener al menos 10 caracteres para entender tu solicitud.` | `Message must be at least 10 characters so I can understand your request.` |
| `ContactForm` mascot (`action="idle"`) | `Soy capaz de hacer tus ideas realidad.` | `I can turn your ideas into reality.` |
| Clear button `title` & `aria-label` | `Limpiar formulario` | `Clear form` |
| Submit CTA (`default` / `isSubmitting`) | `ENVIAR` / `ENVIANDO...` | `SEND` / `SENDING...` |
| Server status `success` | `Mensaje recibido. Te contactaré a la brevedad.` | `Message received. I'll get back to you shortly.` |
| Server status `invalid_data` | `Datos de formulario inválidos.` | `Invalid form data. Please check the fields and try again.` |
| Server status `send_failed` | `No se pudo procesar tu solicitud en este momento.` | `Unable to process your request right now. Please try again or email me directly.` |

---

## 5. 4-State Async & Interaction Specification

### 5.1 Locale Switcher & Initial Hydration
- **Loading:** Zero network request (static bundled TypeScript dictionary). Resolve initial locale synchronously before paint (via cookie/inline pre-hydration check or SSR prop) so neither `<html lang>` nor above-the-fold text flashes blank or flickers between languages.
- **Empty:** If no stored preference exists and browser language does not match `en*`, default deterministically to `es`.
- **Error:** If `localStorage` / `document.cookie` read or write throws (`SecurityError`), catch silently and apply the selected locale in React state for the active session.
- **Success:** Immediate in-place swap of all UI copy, active `ES`/`EN` underline, `<html lang>`, and `document.title` while preserving scroll offset, focus, and open UI state.

### 5.2 `ContactForm` Submission (`submitContactAction`)
- **Loading (`isSubmitting === true`):** Submit `Button` (`w-[200px] h-[60px]`) disables (`disabled`, `aria-busy="true"`) and displays `"ENVIANDO..."` (`es`) or `"SENDING..."` (`en`) instead of a blank string—preventing double submission and layout shift.
- **Empty (Initial / Cleared):** All 3 inputs show explicit visible `<label htmlFor>` elements above bordered fields with localized placeholders; the ghost trash/clear button renders only when `hasContent === true`.
- **Error (Validation or Server Failure):**
  - Client/Zod validation: `border-red-500` on invalid field + localized inline `<span role="alert">` directly below the field + focus moved to first invalid input.
  - Server failure: Inline `role="alert"` banner (`bg-red-500/10 border border-primary/50 text-primary p-4`) renders localized message mapped from a locale-agnostic error code (`invalid_data` | `send_failed`) so switching `ES <-> EN` updates even an already-displayed banner; user input stays intact for immediate retry.
- **Success:** Inline `role="status"` confirmation banner (`bg-green-500/10 border border-primary/50 text-primary p-4`) displays `"Mensaje recibido. Te contactaré a la brevedad."` / `"Message received. I'll get back to you shortly."` (stored by status key so toggling language translates the active banner) and resets form fields.

### 5.3 Data Collection Views (`ProjectsSection` & `TestimonialGlitch`)
- **Loading / Success:** Synchronous static data render in active locale with accordion (`ProjectsSection`) and 6-second glitch ticker (`TestimonialGlitch`).
- **Empty:** Localized terminal standby blocks (`>_ SYSTEM_STANDBY: No active records found.` and `[ Waiting for server data... ]`).
- **Error:** N/A (compile-time typed static collections).

---

## 6. Pre-Flight Quality Check (`ux-principles.md` Binary Audit Gate)
- [x] **Purpose and single primary CTA are clear in under 5 seconds:** `CONTACTO`/`CONTACT` (`bg-accent`) in `NavBar` and `CONTACTAR`/`GET IN TOUCH` in `HeroSection` remain the sole primary CTAs per viewport; `ES / EN` is visually subordinated as a neutral bordered utility cell.
- [x] **Layout uses 4px/8px spacing, 1 accent color, and zero nested-card clutter:** Uses existing `px-3` (`12px`), `px-4` (`16px`), `gap-6` (`24px`), single `#EB900C` accent, and flat `1px` brutalist dividers.
- [x] **All 4 states (Loading, Empty, Error, Success) are specified:** Covered for locale resolution/switching, `ContactForm` validation & Server Action mutation (fixing the currently blank `isSubmitting` button label), and collection empty states.
- [x] **Forms enforce visible labels, inline field errors, and double-submit protection:** Explicit `<label htmlFor>` -> `<input id>` pairing, inline field errors in active locale, and disabled `ENVIANDO...` / `SENDING...` button during flight.
- [x] **Interactive controls work via keyboard/touch and adapt cleanly to mobile screens:** `>= 44x44px` mobile touch target, `<360px` wordmark overflow guard (`320px` safe), `focus-visible:ring-accent`, focus retention on toggle, and target-language `aria-label`.
- [x] **Reusable primitives come from `.agents/context/stack.md`:** Reuses `Button`, `Container`, `SmartLink`, `TechBadge`, and `SvgMascot` from `src/components/ui/`.
