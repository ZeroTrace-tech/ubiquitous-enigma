# 💌 Tengo algo que decirte... ❤️

Sitio web estático renovado para una declaración de amor, listo para **GitHub Pages**.
Incluye generador de enlaces personalizados, minijuego de 5 corazones, botón "No" evasivo, confeti y notificación opcional por Formspree.

---

## 📂 Estructura

```
├── index.html              # Estructura principal
├── css/
│   └── style.css           # Estilos (extraídos del HTML)
├── js/
│   └── script.js           # Lógica completa (extraída del HTML)
├── _headers                # Cabeceras de seguridad para GitHub Pages
├── .gitignore
└── README.md
```

---

## 🚀 Publicar en GitHub Pages

1. Sube este código a tu repositorio:

   ```bash
   git add .
   git commit -m "feat: sitio renovado de declaración de amor"
   git push origin main
   ```

2. Ve a **Settings → Pages** en tu repositorio.
3. En **Build and deployment → Source**, selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. Guarda. Tu sitio estará en:  
   `https://TU_USUARIO.github.io/TU_REPOSITORIO/`

---

## 🔗 Generar tu enlace personalizado

Haz clic en el botón **"Crea el tuyo ✨"** (esquina inferior derecha) y rellena:

- **Nombre de la persona**: ej. Camila o Mateo
- **Tipo de propuesta**: novia / novio / pareja / cita
- **Mensaje final personalizado** (opcional)
- **ID de Formspree** (opcional): solo el identificador, ej. `xabcdefg`

Al pulsar **Generar enlace**, se crea una URL única con identificador (`?d=...`) que puedes copiar y compartir. Cada enlace es independiente, así que varias personas pueden usarlo al mismo tiempo sin interferir entre sí.

---

## 📧 Notificación opcional con Formspree

Cuando alguien responde **"¡SÍ, ACEPTO!"**, el sitio puede enviarte una notificación por correo:

1. Crea un formulario gratis en [formspree.io](https://formspree.io).
2. Copia solo el ID del endpoint (la parte después de `https://formspree.io/f/`), ej. `xabcdefg`.
3. Al generar tu enlace, pega ese ID en el campo **ID de Formspree**.
4. Comparte el enlace generado. Cuando se acepte la propuesta, recibirás el aviso por email.

> Si dejas el ID vacío, el sitio funciona igual; solo no envía notificaciones.

---

## 🔒 Medidas de seguridad incluidas

- **CSP (Content-Security-Policy):** solo scripts/estilos propios, conexión solo a Formspree.
- **X-Frame-Options: DENY:** evita clickjacking (iframes).
- **X-Content-Type-Options: nosniff:** evita sniffing de tipos MIME.
- **Referrer-Policy: no-referrer:** no envía origen al salir.
- **Permissions-Policy:** desactiva cámara, micrófono, geolocalización y pago.
- **frame-ancestors 'none':** el sitio no puede embebirse en otros sitios.
- **Sanitización de entrada:** nombre, rol y mensaje se limpian antes de mostrarse (protección XSS básica).
- **Identificador único por enlace:** cada propuesta tiene su propio ID y aceptación se guarda en `localStorage` por instancia.
- **Sitio 100 % estático:** no hay base de datos ni backend propio.

Las cabeceras se aplican automáticamente mediante el archivo `_headers` de GitHub Pages.

---

## ♟️ Características

- Generador de enlaces personalizados desde "Crea el tuyo"
- Nombre, tipo de propuesta y mensaje final configurables
- Enlaces individuales con identificador único
- Minijuego de 5 corazones (móvil y escritorio)
- Botón "No" evasivo en PC y móvil
- Celebración con confeti, fecha y ticket final
- Notificación opcional mediante Formspree
- Diseño adaptable (responsive) y sin librerías externas

---

## 🛠️ Tecnologías

HTML5 + CSS3 + JavaScript vanilla (sin dependencias), GitHub Pages con HTTPS, Formspree (email opcional).

---

## 📄 Licencia

Uso libre y personal. Hecho con ❤️.
