# 💌 Tengo algo que decirte… ❤️

Sitio web estático, profesional y responsivo para una declaración de amor interactiva, listo para publicar en **GitHub Pages**. Incluye generador de enlaces personalizados, minijuego de captura de corazones, botón evasivo, celebración con confeti y notificación opcional por correo mediante Formspree.

---

## 📌 Badges del proyecto

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHubPages&logoColor=white)](https://pages.github.com/)
[![Formspree](https://img.shields.io/badge/Formspree-222222?style=for-the-badge&logo=formspree&logoColor=white)](https://formspree.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

---

## 📖 Descripción

Proyecto web completamente estático desarrollado con tecnologías nativas (HTML5, CSS3 y JavaScript vanilla), sin librerías externas ni frameworks. Está diseñado para crear una experiencia romántica interactiva, pero su arquitectura lo convierte en un excelente caso de estudio para **ciberseguridad web**, ya que implementa cabeceras de seguridad, sanitización de entradas y aislamiento por instancia.

El sitio permite que cualquier usuario genere su propio enlace personalizado mediante el botón **"Crea el tuyo ✨"**, configurando nombre, tipo de propuesta (novia, novio, pareja o cita), mensaje final e ID opcional de Formspree para recibir notificaciones.

---

## ⚠️ Importante: deshabilitar Jekyll (solución al error de Pages)

Este sitio es **100 % estático** y **no usa Jekyll**. GitHub Pages, por defecto, intenta construir sitios con Jekyll y eso genera el error:

> `No such file or directory @ dir_chdir0 - /github/workspace/docs`

Para corregirlo, sigue estos dos pasos:

### 1. Archivo `.nojekyll`
El repositorio ya incluye un archivo vacío llamado `.nojekyll` en la raíz. Este archivo le indica a GitHub Pages que **no procese el sitio con Jekyll** y que sirva los archivos tal cual están.

Si no existe, créalo manualmente:

```bash
touch .nojekyll
git add .nojekyll
git commit -m "feat: add .nojekyll to disable Jekyll on GitHub Pages"
git push origin main
```

### 2. Configuración correcta de GitHub Pages
En **Settings → Pages** de tu repositorio:

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/ (root)` ← **IMPORTANTE: no selecciones `/docs`**, porque esa carpeta no existe y causa el error.

Luego haz clic en **Save**. El sitio estará listo en 1-2 minutos.

---

## ✨ Características principales

| Característica | Descripción |
|----------------|-------------|
| 🎯 **Generador de enlaces personalizados** | Crea URLs únicas con identificador (`?d=...`) configurando nombre, rol, mensaje y Formspree. |
| 🎮 **Minijuego de corazones** | Captura 5 corazones en movimiento para desbloquear la pregunta final. Funciona en móvil y escritorio. |
| 🙈 **Botón «No» evasivo** | El botón negativo se mueve al intentar hacer clic o pasar el cursor, aumentando la escala del botón «Sí». |
| 🎉 **Celebración con confeti** | Partículas animadas en canvas al aceptar la propuesta. |
| 🎟️ **Ticket final** | Vale por una cita inolvidable con fecha automática. |
| 📧 **Notificación opcional Formspree** | Envía un aviso por correo cuando alguien acepta la propuesta (configurable por enlace). |
| 📱 **Diseño responsivo** | Adaptable a móviles, tabletas y escritorio con `min-height: 100dvh` y media queries. |
| ♿ **Accesibilidad** | Navegación por teclado, `aria-label`, `prefers-reduced-motion` y contraste adecuado. |
| 🔒 **Seguridad web** | CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy y sanitización de entradas. |
| 🧱 **Sin dependencias** | Código vanilla: solo HTML, CSS y JavaScript puro. |

---

## 🖼️ Vista previa / Demo

> Reemplaza `TU_USUARIO` y `TU_REPOSITORIO` por los datos reales de tu repositorio una vez activado GitHub Pages.

| Entorno | Enlace |
|---------|--------|
| Producción (GitHub Pages) | `https://TU_USUARIO.github.io/TU_REPOSITORIO/` |
| Generador de enlaces | Abre el sitio y pulsa **"Crea el tuyo ✨"** |

---

## 📂 Estructura del proyecto

```
TU_REPOSITORIO/
├── index.html              # Estructura principal (enlaza CSS y JS por separado)
├── css/
│   └── style.css           # Estilos: variables, glassmorfismo, animaciones y responsive
├── js/
│   └── script.js           # Lógica completa: ProposalApp, HeartCatcherGame, ParticleEngine, PayloadCodec
├── _headers                # Cabeceras de seguridad aplicadas por GitHub Pages
├── .nojekyll               # Deshabilita Jekyll en GitHub Pages (sitio estático)
├── .gitignore              # Archivos y carpetas ignorados por Git
└── README.md               # Documentación del proyecto
```

---

## 🚀 Despliegue en GitHub Pages

Sigue estos pasos para publicar el sitio de forma gratuita con HTTPS:

### 1. Sube el código a GitHub

```bash
git init
git add .
git commit -m "feat: sitio de declaración de amor listo para GitHub Pages"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

### 2. Activa GitHub Pages

1. Ve a tu repositorio en GitHub.
2. Haz clic en **Settings** → **Pages** (en el menú lateral).
3. En **Build and deployment** → **Source**, selecciona **Deploy from a branch**.
4. En **Branch**, elige `main`.
5. En **Folder**, elige `/ (root)`.
6. Haz clic en **Save**.

Tu sitio estará disponible en aproximadamente 1-2 minutos en:  
**`https://TU_USUARIO.github.io/TU_REPOSITORIO/`**

---

## 🎯 Uso del sitio

### Como visitante

Abre el enlace del sitio y navega por los pasos:

1. **Paso 1:** Saludo inicial y botón «Continuar».
2. **Paso 2:** Mensaje intermedio y botón «Siguiente reto».
3. **Paso 3:** Minijuego — atrapa los 5 corazones para continuar.
4. **Paso 4:** Pregunta final con botón «Sí» fijo y botón «No» evasivo.
5. **Paso 5:** Celebración, confeti, ticket de cita y mensaje personalizado.

### Personalización por parámetros de URL

Puedes personalizar el nombre y el rol directamente en la URL sin generar un enlace:

```
https://TU_USUARIO.github.io/TU_REPOSITORIO/?nombre=Camila&rol=novia
```

| Parámetro | Valores permitidos | Ejemplo |
|-----------|-------------------|---------|
| `nombre` | Texto (máx. 35 caracteres) | `Ana`, `Carlos` |
| `rol` | `novia`, `novio`, `pareja`, `cita` | `novia` |

---

## 🛠️ Generador de enlaces únicos

Desde la opción **"Crea el tuyo ✨"** (esquina inferior derecha) puedes generar una URL exclusiva:

1. Escribe el **nombre de la persona**.
2. Selecciona el **tipo de propuesta** (novia / novio / pareja / cita).
3. Opcional: escribe un **mensaje final personalizado** (máx. 180 caracteres).
4. Opcional: ingresa el **ID de Formspree** para recibir notificaciones por correo.
5. Pulsa **Generar enlace**. Se creará una URL con identificador único (`?d=...`) y se copiará al portapapeles automáticamente.

Cada enlace es independiente: varias personas pueden usarlo al mismo tiempo sin interferir entre sí.

---

## 📧 Configurar notificaciones con Formspree

Cuando alguien responde **«¡SÍ, ACEPTO!»**, el sitio puede enviarte una notificación por correo electrónico:

1. Crea una cuenta gratuita en [Formspree](https://formspree.io).
2. Crea un nuevo formulario y copia el **ID del endpoint** (la parte después de `https://formspree.io/f/`), por ejemplo: `xabcdefg`.
3. Al generar tu enlace personalizado, pega ese ID en el campo **ID de Formspree**.
4. Comparte el enlace generado. Al aceptar la propuesta, recibirás el aviso en el correo asociado a tu cuenta de Formspree.

> Si dejas el campo vacío, el sitio funciona normalmente, solo que no envía notificaciones por correo.

---

## 🔒 Seguridad implementada

El proyecto aplica buenas prácticas de seguridad web incluso siendo un sitio estático:

- **Content-Security-Policy (CSP):** restringe scripts, estilos, imágenes y conexiones solo a orígenes propios y a Formspree.
- **X-Frame-Options: DENY:** impide que el sitio se incruste en iframes de otros dominios (protección contra clickjacking).
- **X-Content-Type-Options: nosniff:** evita que el navegador adivine el tipo MIME de los recursos.
- **Referrer-Policy: no-referrer:** no envía información de origen al salir del sitio.
- **Permissions-Policy:** desactiva acceso a cámara, micrófono, geolocalización y APIs de pago.
- **frame-ancestors 'none':** el sitio no puede ser embebido en páginas externas.
- **Sanitización de entrada:** nombre, rol y mensaje se limpian antes de renderizarse (eliminación de `<` y `>` para prevenir XSS básico).
- **Identificador único por instancia:** cada enlace generado tiene su propio ID y la aceptación se guarda en `localStorage` de forma aislada.
- **Sitio 100 % estático:** no hay base de datos ni backend propio expuesto.

Las cabeceras se aplican automáticamente mediante el archivo `_headers` de GitHub Pages.

---

## ⚙️ Arquitectura técnica

El código JavaScript está organizado en clases con responsabilidades claras:

- **`ProposalApp`:** controla la navegación entre pasos, carga de personalización, eventos del botón evasivo, aceptación de la propuesta y comunicación con Formspree.
- **`HeartCatcherGame`:** gestiona el minijuego de captura de corazones, movimiento aleatorio, progreso y detección de clics.
- **`ParticleEngine`:** renderiza la celebración con confeti usando el API Canvas de HTML5.
- **`PayloadCodec`:** codifica y decodifica los datos del enlace personalizado en Base64 URL-safe, permitiendo compartir configuraciones complejas en la URL de forma compacta.

Flujo de datos del enlace personalizado:

```
Formulario del creador → JSON → PayloadCodec.encode() → Base64 URL → Parámetro ?d= → PayloadCodec.decode() → Personalización del sitio
```

---

## 🌐 Compatibilidad y accesibilidad

- Navegadores modernos: Chrome, Edge, Firefox, Safari y móviles.
- Diseño responsivo con unidades relativas (`clamp`, `vw`, `dvh`).
- Soporte para `prefers-reduced-motion`: los usuarios con movimiento reducido verán animaciones desactivadas automáticamente.
- Atributos `aria-label` y navegación por teclado en botones y controles principales.

---

## 🗺️ Roadmap / Mejoras futuras

- [ ] Añadir modo oscuro/claro seleccionable por el usuario.
- [ ] Incluir sonidos de celebración y clic en corazones.
- [ ] Exportar el ticket final como imagen descargable.
- [ ] Añadir más idiomas (inglés, portugués, etc.).
- [ ] Implementar pruebas unitarias con Jest o Vitest.
- [ ] Integrar análisis de accesibilidad automatizado (axe-core).

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Si deseas mejorar este proyecto:

1. Haz un **fork** del repositorio.
2. Crea una rama para tu característica: `git checkout -b feature/mejora`.
3. Realiza tus cambios y confirma: `git commit -m "feat: descripción de la mejora"`.
4. Sube tu rama: `git push origin feature/mejora`.
5. Abre un **Pull Request** describiendo los cambios.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente, incluso con fines comerciales, siempre que se incluya el aviso de copyright original.

[Ver licencia completa](https://opensource.org/licenses/MIT)

---

## 👨‍💻 Autor / Créditos

Creado con dedicación por @CodigoSecreto. Proyecto personal concebido como espacio de experimentación técnica para perfeccionar el diseño, la estructura y el endurecimiento de sitios estáticos.

---

## 📬 Soporte y contacto

Si tienes dudas sobre el despliegue, la configuración de Formspree o mejoras de seguridad, abre un **Issue** en este repositorio o contacta mediante los canales del perfil de GitHub.

---

> ⚠️ **Nota importante:** Este proyecto tiene fines educativos y personales. El uso del botón evasivo y las técnicas de interacción deben usarse de manera ética y responsable, únicamente en entornos controlados y con consentimiento.
