# Despliegue en Vercel

Guía para publicar el sitio sin dominio propio, usando la URL gratuita
`https://<proyecto>.vercel.app`.

## Requisitos

- Node.js 20.9 o superior.
- Repositorio en GitHub: `nolascomalave/lilascakes_20-website`.
- Cuenta en [Vercel](https://vercel.com).
- Access key de Web3Forms creada con el correo que debe recibir las consultas.

## 1. Crear el proyecto

1. En Vercel: **Add New → Project**.
2. Importa el repositorio `lilascakes_20-website`.
3. Configuración:
   - Framework Preset: **Next.js** (se detecta solo).
   - Root Directory: `./`.
   - Build Command: `npm run build`.
   - Install Command: `npm install`.
4. No subas `.env.local`; está ignorado por Git.

## 2. Variable de entorno

En **Project Settings → Environment Variables** añade:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=tu-access-key
```

Márcala para **Production**, **Preview** y **Development**.

- Es una clave pública por diseño: se incluye en el bundle del navegador.
- Se inyecta en tiempo de build. Si la cambias, hay que **redesplegar**.
- `EMAIL_PROVIDER` y `CONTACT_EMAIL_TO` ya no se usan.

## 3. Desplegar y fijar la URL real

1. Pulsa **Deploy** y espera a que termine.
2. Copia la URL gratuita, por ejemplo:
   `https://lilascakes-20.vercel.app`
3. Edita `src/config/site.ts`:

```ts
url: "https://lilascakes-20.vercel.app",
```

4. Haz commit y push. Vercel volverá a desplegar.
5. Comprueba:
   - `/robots.txt` → `Sitemap` y `Host` con la URL nueva.
   - `/sitemap.xml` → URLs absolutas correctas.
   - Vista previa de Open Graph con la imagen `og-1200x630.jpeg`.

> Si más adelante compras un dominio, solo cambia `siteConfig.url` y
> actualiza la access key si hace falta.

## 4. Probar el formulario

1. Abre la URL de producción.
2. Envía una consulta real desde el formulario.
3. Revisa la bandeja del correo asociado a la access key y la carpeta de spam.

La access key actual está creada con un correo de desarrollo. Para que las
consultas lleguen al cliente, crea una key nueva con su correo y sustitúyela
en Vercel.

### Si Web3Forms falla en `*.vercel.app`

Web3Forms puede bloquear subdominios gratuitos. Si el formulario devuelve
error en producción pero funciona en local:

1. Revisa la consola del navegador y la respuesta de `api.web3forms.com`.
2. Si es un bloqueo de dominio, cambia el adaptador
   `src/lib/email/web3forms.ts` por Formspree o EmailJS.
3. El formulario y las validaciones no cambian: solo se reemplaza la función
   `sendContactMessage`.

## 5. Cerrar la página legal

La página `/legal` y `/en/legal` está temporalmente en `noindex` y fuera del
sitemap para no indexar el aviso de “Versión de prueba”.

Antes de publicarla definitivamente:

1. Rellena `[razón social pendiente]` y `[pendiente]` (RIF) en
   `messages/es.json` y `messages/en.json`.
2. Revisa el texto con un abogado.
3. Elimina `draftNotice` de ambos idiomas.
4. Actualiza la fecha de `updated`.
5. En `app/[locale]/legal/page.tsx`, cambia `index: false` por `index: true`.
6. Vuelve a añadir `/legal` y `/en/legal` en `app/sitemap.ts`.
7. Redespliega.

## 6. Verificación final

- [ ] El formulario envía y llega al correo correcto.
- [ ] El toast de éxito aparece y los campos se limpian.
- [ ] El toast de error aparece si se fuerza un fallo.
- [ ] ES/EN y claro/oscuro funcionan.
- [ ] 390, 768 y 1440 px sin solapamientos.
- [ ] `/sitemap.xml`, `/robots.txt` y canonical usan la URL de Vercel.
- [ ] Lighthouse sin regresiones.
- [ ] Cabeceras de seguridad presentes:

```bash
curl -I https://<proyecto>.vercel.app
```

Debe incluir `X-Content-Type-Options`, `Referrer-Policy`,
`Permissions-Policy` y `Strict-Transport-Security`.

## 7. Rollback

En Vercel: **Deployments → seleccionar un despliegue anterior → Promote**.
También puedes revertir el commit en Git y volver a desplegar.

## Notas

- El plan **Hobby** de Vercel está pensado para proyectos personales o no
  comerciales. Una web de pastelería es comercial; revisa los términos. Si
  prefieres evitarlo, Netlify o Cloudflare Pages tienen planes gratuitos que
  permiten uso comercial.
- El plan gratuito de Web3Forms permite 250 envíos al mes y no incluye
  restricción por dominio. Si aparece spam, valora hCaptcha o un proveedor
  con servidor propio.
- No guardes la access key en el repositorio. En local va en `.env.local`;
  en producción, en las variables de Vercel.
