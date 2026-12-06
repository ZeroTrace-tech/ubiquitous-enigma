# 💌 Una pregunta especial

Sitio web estático para una declaración de amor, listo para **GitHub Pages**.
Incluye minijuego de corazones, botón "No" evasivo, confeti y notificación opcional por Formspree.

---

## 📂 Estructura del proyecto

```
├── index.html              # Estructura principal
├── css/
│   └── style.css           # Todos los estilos (extraído del HTML original)
├── js/
│   └── script.js           # Toda la lógica (extraída del HTML original)
├── _headers                # Cabeceras de seguridad para GitHub Pages
├── .gitignore
└── README.md
```

---

## 🚀 Publicar en GitHub Pages

1. Crea un repositorio público en GitHub (ej. `declaracion-amor`).
2. Sube este código:

   ```bash
   git init
   git add .
   git commit -m "feat: sitio de declaración de amor"
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git branch -M main
   git push -u origin main
   ```

3. Ve a **Settings → Pages** en tu repositorio.
4. En **Build and deployment → Source**, selecciona **Deploy from a branch** y la rama `main` (carpeta `/root`).
5. Guarda. Tu sitio estará en:  
   `https://TU_USUARIO.github.io/TU_REPOSITORIO/`

---

## 📧 Configurar Formspree (notificación por email)

Cuando la persona responde "SÍ", el sitio puede enviarte una notificación opcional por correo.

1. Crea un formulario gratuito en [Formspree](https://formspree.io).
2. Copia la URL del endpoint (formato `https://formspree.io/f/XXXXXXXX`).
3. Abre `/workspace/js/script.js` y busca `CONFIG.formspreeEndpoint`.
4. Reemplaza el texto vacío por tu endpoint:

   ```js
   formspreeEndpoint: "https://formspree.io/f/TU_ID_AQUÍ",
   ```

5. Vuelve a subir los cambios a GitHub. GitHub Pages se actualizará automáticamente.

> Si dejas el endpoint vacío, el sitio funciona igual, solo que no envía notificaciones por email.

---

## 👤 Personalizar nombre y rol (multiusuario)

La página se personaliza **por URL**, así que varias personas pueden usarla al mismo tiempo sin interferir entre sí.

Añade parámetros a la URL:

| Parámetro | Valores permitidos | Ejemplo |
|-----------|-------------------|---------|
| `nombre` | Cualquier texto (máx. 35 caracteres) | `Ana`, `Carlos` |
| `rol` | `novia`, `novio`, `pareja` | `novia` |

**Ejemplos:**

- Declaración de chica a chico:  
  `https://TU_USUARIO.github.io/TU_REPO/?nombre=Lucía&rol=novia`
- Declaración de chico a chica:  
  `https://TU_USUARIO.github.io/TU_REPO/?nombre=Martín&rol=novio`
- Genérico:  
  `https://TU_USUARIO.github.io/TU_REPO/?nombre=Sofía&rol=pareja`

Cada enlace es independiente: el nombre y el rol solo se aplican a quien abra ese enlace concreto.

---

## 🔒 Medidas de seguridad incluidas

- **CSP (Content-Security-Policy):** solo permite scripts y estilos propios, y conexión a Formspree.
- **X-Frame-Options: DENY:** evita que el sitio se incruste en iframes (clickjacking).
- **X-Content-Type-Options: nosniff:** evita el sniffing de tipos MIME.
- **Referrer-Policy: no-referrer:** no envía información de origen al salir del sitio.
- **Permissions-Policy:** desactiva cámara, micrófono, geolocalización y pago.
- **frame-ancestors 'none':** el sitio no puede ser embebido en otros sitios.
- **Sanitización de entrada:** el nombre y rol de la URL se limpian antes de mostrarse (evita XSS básico).
- **Todo el sitio es estático:** no hay base de datos ni backend propio que exponga datos.

Las cabeceras se aplican automáticamente mediante el archivo `_headers` de GitHub Pages.

---

## ♿ Accesibilidad

- Navegable con teclado.
- Indicadores de progreso (`aria-label`).
- Preferencia `prefers-reduced-motion` para desactivar animaciones si el usuario lo desea.
- Colores con suficiente contraste sobre fondo oscuro.

---

## 🛠️ Tecnologías

- HTML5
- CSS3 (variables, backdrop-filter, grid/flex)
- JavaScript vanilla (sin dependencias)
- GitHub Pages (hosting gratuito con HTTPS)
- Formspree (email opcional)

---

## 📄 Licencia

Uso libre y personal. Hecho con ❤️.
