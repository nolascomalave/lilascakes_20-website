import { siteConfig } from "@/config/site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
  consent: boolean;
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

/**
 * Único punto de envío del formulario.
 *
 * Web3Forms exige que la petición salga del navegador (bloquea el backend por
 * antispam). La access key es pública por diseño. Si algún día se cambia de
 * proveedor, solo se reemplaza esta función: el formulario no cambia.
 */
export async function sendContactMessage(
  input: ContactMessage,
): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error("Missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY");
  }

  const name = input.name.trim();
  const email = input.email.trim();

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Nueva consulta web — ${name}`,
      from_name: siteConfig.name,
      name,
      email,
      replyto: email,
      message: input.message.trim(),
      consent: input.consent ? "Aceptado" : "No aceptado",
      botcheck: false,
    }),
  });

  const data = (await response
    .json()
    .catch(() => null)) as Web3FormsResponse | null;

  if (!response.ok || !data?.success) {
    throw new Error(`Web3Forms: ${data?.message ?? "send failed"}`);
  }
}
