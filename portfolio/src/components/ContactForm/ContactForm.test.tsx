import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ContactForm from './ContactForm';
import { buildMailto, submitContact, validateContact } from './submitContact';

const EMAIL = 'hola@example.com';
const ENDPOINT = 'https://formspree.io/f/test';

function fillForm() {
  fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Ada Lovelace' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
  fireEvent.change(screen.getByLabelText('Mensaje'), { target: { value: 'Hola, me gustaría hablar contigo.' } });
}

function mockFetchOnce(ok: boolean, body: unknown) {
  const fetchMock = jest.fn().mockResolvedValue({ ok, status: ok ? 200 : 422, json: async () => body });
  (globalThis as { fetch?: unknown }).fetch = fetchMock;
  return fetchMock;
}

describe('ContactForm', () => {
  afterEach(() => {
    delete (globalThis as { fetch?: unknown }).fetch;
  });

  it('shows accessible validation errors instead of submitting', () => {
    const fetchMock = mockFetchOnce(true, {});
    render(<ContactForm email={EMAIL} locale="es" endpoint={ENDPOINT} />);

    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    const name = screen.getByLabelText('Nombre');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Escribe tu nombre.');
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends the message and shows the success state', async () => {
    const fetchMock = mockFetchOnce(true, { ok: true });
    render(<ContactForm email={EMAIL} locale="es" endpoint={ENDPOINT} />);

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    expect(await screen.findByRole('heading', { name: '¡Mensaje enviado!' })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(ENDPOINT, expect.objectContaining({ method: 'POST' }));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ name: 'Ada Lovelace', email: 'ada@example.com' });
  });

  it('shows the server error inside the UI', async () => {
    mockFetchOnce(false, { errors: [{ message: 'Formulario no encontrado' }] });
    render(<ContactForm email={EMAIL} locale="es" endpoint={ENDPOINT} />);

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Formulario no encontrado');
    expect(alert).toHaveTextContent(EMAIL);
    await waitFor(() => expect(screen.getByRole('button', { name: /enviar mensaje/i })).toBeEnabled());
  });

  it('explains the mailto fallback when no service is configured', () => {
    render(<ContactForm email={EMAIL} locale="es" />);
    expect(screen.getByText('Se abrirá tu cliente de correo.')).toBeInTheDocument();
  });
});

describe('submitContact', () => {
  const data = { name: 'Ada', email: 'ada@example.com', message: 'Mensaje de prueba largo' };

  it('adds the Web3Forms access key when provided', async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ success: true }) });
    const result = await submitContact(data, { endpoint: 'https://api.web3forms.com/submit', accessKey: 'k', fetchImpl });
    expect(result).toEqual({ ok: true });
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body)).toMatchObject({ access_key: 'k' });
  });

  it('never throws on network errors', async () => {
    const fetchImpl = jest.fn().mockRejectedValue(new Error('offline'));
    const result = await submitContact(data, { endpoint: ENDPOINT, fetchImpl });
    expect(result.ok).toBe(false);
  });

  it('ignores bots that fill the honeypot', async () => {
    const fetchImpl = jest.fn();
    const result = await submitContact({ ...data, company: 'spam' }, { endpoint: ENDPOINT, fetchImpl });
    expect(result).toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('validates and builds a mailto link', () => {
    expect(validateContact({ name: '', email: 'x', message: 'corto' })).toEqual({
      name: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
    });
    expect(validateContact(data)).toEqual({});
    expect(buildMailto(EMAIL, data)).toMatch(/^mailto:hola@example\.com\?subject=Contacto/);
  });
});

describe('ContactForm in English', () => {
  afterEach(() => {
    delete (globalThis as { fetch?: unknown }).fetch;
  });

  it('shows labels and validation errors in English', () => {
    render(<ContactForm email={EMAIL} locale="en" endpoint={ENDPOINT} />);

    expect(screen.getByRole('heading', { name: 'Send me a message' })).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveAttribute('placeholder', 'Tell me about the role or the project…');
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Please enter your name.');
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Please enter a valid email, e.g. name@company.com.');
  });

  it('shows the success state in English and tags the subject', async () => {
    const fetchMock = mockFetchOnce(true, { ok: true });
    render(<ContactForm email={EMAIL} locale="en" endpoint={ENDPOINT} />);

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Lovelace' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello, I would like to talk.' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('heading', { name: 'Message sent!' })).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)._subject).toMatch(/\[EN\]$/);
  });

  it('localizes network errors and the mailto subject', async () => {
    const fetchImpl = jest.fn().mockRejectedValue(new Error('offline'));
    const data = { name: 'Ada', email: 'ada@example.com', message: 'Long enough message' };
    expect(await submitContact(data, { endpoint: ENDPOINT, fetchImpl, locale: 'en' })).toEqual({
      ok: false,
      error: 'Could not connect. Check your connection and try again.',
    });
    expect(decodeURIComponent(buildMailto(EMAIL, data, 'en'))).toContain('subject=Contact from your portfolio: Ada');
  });
});
