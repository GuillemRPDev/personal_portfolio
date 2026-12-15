import { formatPercent, formatRelativeTime } from './format';

const NOW = Date.parse('2026-12-15T12:00:00Z');
const daysAgo = (n: number) => new Date(NOW - n * 24 * 60 * 60 * 1000).toISOString();

describe('formatRelativeTime', () => {
  it.each([
    [0, 'hoy'],
    [1, 'ayer'],
    [3, 'hace 3 días'],
    [14, 'hace 2 semanas'],
    [9, 'la semana pasada'],
    [60, 'hace 2 meses'],
    [400, 'el año pasado'],
    [800, 'hace 2 años'],
  ])('%i días → %s', (days, expected) => {
    expect(formatRelativeTime(daysAgo(days), NOW)).toBe(expected);
  });

  it('devuelve cadena vacía con fechas inválidas', () => {
    expect(formatRelativeTime('no-es-fecha', NOW)).toBe('');
  });
});

describe('formatPercent', () => {
  it('redondea y muestra <1% para valores pequeños', () => {
    expect(formatPercent(85.24)).toBe('85%');
    expect(formatPercent(0.4)).toBe('<1%');
    expect(formatPercent(0)).toBe('0%');
  });
});
