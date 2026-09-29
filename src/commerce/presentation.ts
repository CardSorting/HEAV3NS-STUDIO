import { CommerceError } from './types';
export function priceInCents(input: string) {
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(input.trim()))
    throw new CommerceError('Enter a price in dollars with up to two decimal places.');
  const [whole, fraction = ''] = input.trim().split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  if (cents > 10000000) throw new CommerceError('Price must be $100,000 or less.');
  return cents;
}
export function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}
export function csv(rows: (string | number)[][]) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          let text = String(value);
          // Spreadsheet applications can execute formula-like values even inside quoted cells.
          if (/^[\s]*[=+@-]|^[\t\r]/.test(text)) text = `'${text}`;
          return `"${text.replaceAll('"', '""')}"`;
        })
        .join(','),
    )
    .join('\r\n');
}
export function downloadCsv(name: string, rows: (string | number)[][]) {
  const url = URL.createObjectURL(
    new Blob(['\uFEFF', csv(rows)], { type: 'text/csv;charset=utf-8' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
