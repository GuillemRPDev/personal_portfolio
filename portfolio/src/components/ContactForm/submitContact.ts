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
 *
 * Los mensajes que ve el visitante salen de los diccionarios (`form.*`) en
 * el idioma de la página. El asunto que te llega a ti sigue en español y
 * lleva [EN] si el mensaje viene de la versión en inglés.
 */

import { defaultLocale, getTranslations, type Locale } from '../../i18n';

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
  /** Idioma de los mensajes de error. Por defecto, español. */
  locale?: Locale;
  fetchImpl?: typeof fetch;
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validación de cliente. Devuelve un objeto vacío si todo es correcto. */
export function validateContact(data: ContactData, locale: Locale = defaultLocale): ContactErrors {
  const t = getTranslations(locale);
  const errors: ContactErrors = {};
  if (data.name.trim().length < 2) errors.name = t('form.error.name');
  if (!EMAIL_RE.test(data.email.trim())) errors.email = t('form.error.email');
  if (data.message.trim().length < 10) errors.message = t('form.error.message');
  return errors;
}

export function isContactConfigured(config: ContactConfig): boolean {
  return Boolean(config.endpoint?.trim());
}

/** URL mailto: con asunto y cuerpo, para el modo sin servicio configurado. */
export function buildMailto(to: string, data: ContactData, locale: Locale = defaultLocale): string {
  const subject = getTranslations(locale)('form.mailtoSubject', { name: data.name.trim() });
  const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Envía el mensaje. Nunca lanza: devuelve `{ ok: false, error }` si algo falla. */
export async function submitContact(data: ContactData, config: ContactConfig): Promise<SubmitResult> {
  const locale = config.locale ?? defaultLocale;
  const t = getTranslations(locale);
  const endpoint = config.endpoint?.trim();
  if (!endpoint) return { ok: false, error: t('form.error.notConfigured') };

  // Bot detectado: se simula éxito sin enviar nada.
  if (data.company) return { ok: true };

  // Asunto del email que recibes tú: en español, con el idioma si no es el por defecto.
  const languageTag = locale === defaultLocale ? '' : ` [${locale.toUpperCase()}]`;
  const subject = `Nuevo mensaje de ${data.name.trim()} desde el portfolio${languageTag}`;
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
      return { ok: false, error: detail || t('form.error.server', { status: res.status }) };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: t('form.error.network') };
  }
}
