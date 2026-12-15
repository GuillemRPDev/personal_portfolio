/**
 * Envío del formulario de contacto a un servicio externo.
 *
 * Configuración (variables de entorno públicas, en `.env` o en Vercel):
 *
 *   PUBLIC_FORM_ENDPOINT     URL a la que se hace POST.
 *                            Formspree:  https://formspree.io/f/<id>
 *                            Web3Forms:  https://api.web3forms.com/submit
 *   PUBLIC_FORM_ACCESS_KEY   Solo Web3Forms: tu access key (es pública).
 *
 * Sin endpoint, el formulario abre el cliente de correo (mailto:) con el
 * mensaje ya escrito, así nunca se pierde un contacto.
 */

export interface ContactData {
  name: string;
  email: string;
  message: string;
  /** Honeypot anti-spam: los humanos lo dejan vacío. */
  company?: string;
}

export interface ContactConfig {
  endpoint?: string;
  accessKey?: string;
  fetchImpl?: typeof fetch;
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validación de cliente. Devuelve un objeto vacío si todo es correcto. */
export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};
  if (data.name.trim().length < 2) errors.name = 'Escribe tu nombre.';
  if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Introduce un email válido, p. ej. nombre@empresa.com.';
  if (data.message.trim().length < 10) errors.message = 'Cuéntame un poco más (mínimo 10 caracteres).';
  return errors;
}

export function isContactConfigured(config: ContactConfig): boolean {
  return Boolean(config.endpoint?.trim());
}

/** URL mailto: con asunto y cuerpo, para el modo sin servicio configurado. */
export function buildMailto(to: string, data: ContactData): string {
  const subject = `Contacto desde el portfolio: ${data.name.trim()}`;
  const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Envía el mensaje. Nunca lanza: devuelve `{ ok: false, error }` si algo falla. */
export async function submitContact(data: ContactData, config: ContactConfig): Promise<SubmitResult> {
  const endpoint = config.endpoint?.trim();
  if (!endpoint) return { ok: false, error: 'El formulario no está configurado.' };

  // Bot detectado: se simula éxito sin enviar nada.
  if (data.company) return { ok: true };

  const subject = `Nuevo mensaje de ${data.name.trim()} desde el portfolio`;
  const payload: Record<string, string> = {
    name: data.name.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
  };

  if (config.accessKey) {
    // Web3Forms
    Object.assign(payload, { access_key: config.accessKey, subject, from_name: payload.name });
  } else {
    // Formspree y compatibles
    Object.assign(payload, { _subject: subject, _replyto: payload.email });
  }

  try {
    const doFetch = config.fetchImpl ?? fetch;
    const res = await doFetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
      errors?: { message?: string }[];
    } | null;

    if (!res.ok || json?.success === false) {
      const detail = json?.errors?.[0]?.message ?? json?.message;
      return { ok: false, error: detail || `El servidor respondió con un error (${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.' };
  }
}
