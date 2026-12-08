# Despliegue en Netlify

Guía del sitio publicado sin dominio propio:

**https://lilascakes.netlify.app**

## Requisitos

- Node.js 20.9 o superior.
- Repositorio en GitHub: `nolascomalave/lilascakes_20-website`.
- Cuenta en [Netlify](https://www.netlify.com).
- Access key de Web3Forms creada con el correo que debe recibir las consultas.

## 1. Proyecto en Netlify

El proyecto está conectado al repositorio y Netlify detecta Next.js automáticamente:

- Build command: `npm run build`.
- Publish directory: `.next`.
- El adaptador `@netlify/plugin-nextjs` se instala y actualiza solo. **No lo fijes** en `package.json`.
- La rama de producción es `main`.

Si alguna vez hay que recrearlo:

1. Netlify → **Add new site → Import an existing project**.
2. Conecta GitHub y selecciona `lilascakes_20-website`.
3. Netlify propone la configuración de Next.js; acéptala.
4. Añade la variable de entorno del punto 2.

## 2. Variable de entorno

En **Site configuration → Environment variables**:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=tu-access-key
```

Márcala para **Production**, **Deploy Previews** y **Branch deploys**.

- Es una clave pública por diseño: se incluye en el bundle del navegador.
- Se inserta en **tiempo de build**. Si la cambias, hay que lanzar un nuevo
  deploy; no basta con guardar la variable.
- Después de cambiarla: **Deploys → Trigger deploy → Clear cache and deploy site**.

## 3. URL de producción

La URL vive en `src/config/site.ts`:

```ts
url: "https://lilascakes.netlify.app",
```

Se usa para canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml` y
`robots.txt`. Si algún día cambia la URL o se compra un dominio, actualiza
este valor, haz commit/push y verifica el redeploy.

## 4. Probar el formulario

1. Abre `https://lilascakes.netlify.app/#contacto`.
2. Envía una consulta con un correo real.
3. Revisa la bandeja asociada a la access key y la carpeta de spam.

El formulario envía directamente desde el navegador a Web3Forms; no usa
Netlify Functions. Verificado en producción: `POST 200`, toast de éxito y
campos limpios.

La access key actual está creada con un correo de desarrollo. Para que las
consultas lleguen al cliente, crea una key nueva con su correo y sustitúyela
en Netlify.

### Si Web3Forms dejara de aceptar `netlify.app`

El sitio ya funcionó en este subdominio, pero si en el futuro Web3Forms
bloquea el dominio:

1. Revisa la consola del navegador y la respuesta de `api.web3forms.com`.
2. Cambia el adaptador `src/lib/email/web3forms.ts` por Formspree o EmailJS.
3. El formulario y las validaciones no cambian: solo se reemplaza la función
   `sendContactMessage`.

## 5. Página legal

La página legal es oficial e indexable. Se revisó internamente con base en la
normativa venezolana aplicable; no sustituye asesoría legal. Cuando haya
abogado, se revisa y se ajusta si hace falta.

- Titular: `siteConfig.legalName`, persona natural; sin RIF.
- Nombre corto: `siteConfig.shortName`, usado en la firma de filosofía.
- Correo: `siteConfig.email`; los mensajes usan `{email}` y la página legal lo
  interpola.
- Nombres: `{legalName}` y `{shortName}` en los mensajes; solo existen en
  `siteConfig`.
- `/legal` y `/en/legal` están incluidas en `app/sitemap.ts` y no llevan
  `noindex`.
- La fecha de actualización está en `messages/*.json` (`legal.updated`).

Pendiente fuera del sitio:

- Permiso sanitario artesanal del SACS y RIF para la actividad, si corresponde.
- Revisión futura por un abogado.

## 6. Plan Free de Netlify

El proyecto está en el plan Free:

- **300 créditos/mes**.
- Deploy de producción: 15 créditos.
- Ancho de banda: 20 créditos/GB.
- Peticiones: 2 créditos/10.000.
- Si se agotan, **el sitio se pausa** hasta el siguiente ciclo.
- El badge “Powered by Netlify” se puede desactivar en
  **Project configuration → General → Powered by Netlify badge**. En este
  proyecto ya está desactivado.
- Si el sitio se pausa o necesitas más margen, el plan Personal cuesta
  $9/mes y ofrece 1.000 créditos.

Revisa el consumo en Netlify → **Usage** después de cada campaña o pico de
tráfico.

## 7. Verificación final

- [ ] El formulario envía y llega al correo correcto.
- [ ] El toast de éxito aparece y los campos se limpian.
- [ ] El toast de error aparece si se fuerza un fallo.
- [ ] ES/EN y claro/oscuro funcionan.
- [ ] 390, 768 y 1440 px sin solapamientos.
- [ ] `/sitemap.xml`, `/robots.txt` y canonical usan
      `https://lilascakes.netlify.app`.
- [ ] Open Graph usa `https://lilascakes.netlify.app/og-1200x630.jpeg`.
- [ ] `/legal` y `/en/legal` están indexables y en el sitemap.
- [ ] Lighthouse sin regresiones.

Cabeceras de seguridad (se aplican desde `next.config.ts`):

```bash
curl -I https://lilascakes.netlify.app
```

Debe incluir `X-Content-Type-Options`, `Referrer-Policy`,
`Permissions-Policy`, `X-Frame-Options` y `Strict-Transport-Security`.

## 8. Rollback

En Netlify: **Deploys → seleccionar un deploy anterior → Publish deploy**.
También puedes revertir el commit en Git y volver a desplegar.

## Notas

- No guardes la access key en el repositorio. En local va en `.env.local`;
  en producción, en las variables de Netlify.
- `.env.local` y `.netlify` están ignorados por Git.
- El hero publicado es `public/hero.webp` (~200 KB). Los originales
  `hero-original.jpeg` y `og-original.jpeg` están en `docs/assets/` y no se
  incluyen en el deploy.
- El middleware de idioma (`proxy.ts`) corre en Netlify Edge Functions. No
  usa filesystem ni addons nativos, así que entra dentro de las limitaciones
  documentadas por Netlify para Node Middleware.
