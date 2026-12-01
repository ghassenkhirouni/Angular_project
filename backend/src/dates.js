/** Date du jour en Tunisie au format AAAA-MM-JJ, quel que soit le fuseau du serveur ou du conteneur. */
export function today() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Tunis' }).format(new Date());
}

/** Vrai si la chaîne est une date réelle au format AAAA-MM-JJ (le 30 février est refusé). */
export function isRealDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
