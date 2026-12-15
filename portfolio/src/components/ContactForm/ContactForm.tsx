import React, { useId, useRef, useState } from 'react';
import Icon from '../Icon/Icon';
import {
  buildMailto,
  isContactConfigured,
  submitContact,
  validateContact,
  type ContactData,
  type ContactErrors,
} from './submitContact';
import './ContactForm.css';

interface ContactFormProps {
  /** Email de destino (se muestra y se usa en el modo mailto). */
  email: string;
  /** PUBLIC_FORM_ENDPOINT: Formspree, Web3Forms o similar. */
  endpoint?: string;
  /** PUBLIC_FORM_ACCESS_KEY: solo para Web3Forms. */
  accessKey?: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'mailto' | 'error';

const EMPTY: ContactData = { name: '', email: '', message: '', company: '' };
const FIELDS = ['name', 'email', 'message'] as const;

/**
 * Formulario de contacto con validación accesible y estados de envío
 * (enviando, éxito, error) mostrados en la propia UI.
 */
const ContactForm: React.FC<ContactFormProps> = ({ email, endpoint, accessKey }) => {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [data, setData] = useState<ContactData>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const configured = isContactConfigured({ endpoint });

  const fieldId = (name: string) => `${id}-${name}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    // Si el campo tenía error, se revalida al escribir.
    if (errors[name as keyof ContactErrors]) {
      const next = validateContact({ ...data, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: next[name as keyof ContactErrors] }));
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateContact(data);
    setErrors(found);
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    if (!configured) {
      window.location.href = buildMailto(email, data);
      setStatus('mailto');
      return;
    }

    setStatus('submitting');
    setServerError('');
    const result = await submitContact(data, { endpoint, accessKey });
    if (result.ok) {
      setStatus('success');
      setData(EMPTY);
    } else {
      setStatus('error');
      setServerError(result.error);
    }
  };

  const reset = () => {
    setStatus('idle');
    setErrors({});
  };

  if (status === 'success' || status === 'mailto') {
    return (
      <div className="cform cform--done" role="status" aria-live="polite">
        <span className="cform__done-icon" aria-hidden="true">
          <Icon name="check" size={22} />
        </span>
        <h2 className="cform__title">{status === 'success' ? '¡Mensaje enviado!' : 'Abriendo tu correo…'}</h2>
        <p className="cform__text">
          {status === 'success'
            ? 'Gracias por escribirme. Te responderé lo antes posible.'
            : `Se ha abierto tu cliente de correo con el mensaje preparado. Si no se abre, escríbeme a ${email}.`}
        </p>
        <button type="button" className="btn" onClick={reset}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const submitting = status === 'submitting';

  const field = (name: (typeof FIELDS)[number], label: string, input: React.ReactElement) => (
    <div className={`cform__field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={fieldId(name)} className="cform__label">
        {label}
      </label>
      {input}
      {errors[name] && (
        <p id={`${fieldId(name)}-error`} className="cform__error">
          <Icon name="alert" size={14} />
          {errors[name]}
        </p>
      )}
    </div>
  );

  const a11y = (name: (typeof FIELDS)[number]) => ({
    id: fieldId(name),
    name,
    value: data[name],
    onChange: handleChange,
    disabled: submitting,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
  });

  return (
    <form ref={formRef} className="cform" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <div className="cform__head">
        <h2 className="cform__title">Envíame un mensaje</h2>
        <p className="cform__text">Todos los campos son obligatorios.</p>
      </div>

      <div className="cform__row">
        {field('name', 'Nombre', <input type="text" autoComplete="name" className="cform__input" {...a11y('name')} />)}
        {field('email', 'Email', <input type="email" autoComplete="email" inputMode="email" className="cform__input" {...a11y('email')} />)}
      </div>
      {field(
        'message',
        'Mensaje',
        <textarea rows={6} className="cform__input cform__textarea" placeholder="Cuéntame sobre el puesto o el proyecto…" {...a11y('message')} />,
      )}

      {/* Honeypot: oculto para personas, visible para bots */}
      <div className="cform__hp" aria-hidden="true">
        <label htmlFor={fieldId('company')}>Empresa</label>
        <input id={fieldId('company')} name="company" tabIndex={-1} autoComplete="off" value={data.company} onChange={handleChange} />
      </div>

      {status === 'error' && (
        <div className="cform__alert" role="alert">
          <Icon name="alert" size={16} />
          <p>
            {serverError} También puedes escribirme a{' '}
            <a className="link" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="cform__actions">
        <button type="submit" className="btn btn-primary cform__submit" disabled={submitting}>
          {submitting ? (
            <>
              <Icon name="spinner" className="btn-icon cform__spinner" />
              Enviando…
            </>
          ) : (
            <>
              Enviar mensaje
              <Icon name="send" className="btn-icon btn-icon--arrow" />
            </>
          )}
        </button>
        {!configured && <p className="cform__hint">Se abrirá tu cliente de correo.</p>}
      </div>
    </form>
  );
};

export default ContactForm;
