import { CURRENCIES, RECEIPTS } from '../constants';
import type { Currency, Method, Origin, Receipt } from '../schemas';

const currencyFormatters: Record<Currency, Intl.NumberFormat> = {
  BRL: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
  USD: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' }),
  EUR: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'EUR' }),
};

const rateFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const dayMonthFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'numeric',
  timeZone: 'America/Sao_Paulo',
});

const timeFormatter = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Sao_Paulo',
});

export function formatMoney(amount: number, currency: Currency): string {
  return currencyFormatters[currency].format(amount);
}

export function formatRate(rate: number): string {
  return rateFormatter.format(rate);
}

export function formatDate(iso: string): string {
  const parts = dayMonthFormatter.formatToParts(new Date(iso));
  const day = parts.find((part) => part.type === 'day')?.value ?? '';
  const month = Number(parts.find((part) => part.type === 'month')?.value ?? 1);
  return `${day} ${MONTHS[month - 1]}`;
}

export function formatDateTime(iso: string): string {
  return `${formatDate(iso)}, ${timeFormatter.format(new Date(iso))}`;
}

export function estimateUsd(amount: number, currency: Currency): number {
  return amount / CURRENCIES[currency].rateToUsd;
}

export function getEstimatedUsd(receipt: Receipt): number {
  return receipt.amountSource / receipt.quoteRate;
}

export function getDefaultMethod(currency: Currency): Method {
  return CURRENCIES[currency].methods[0];
}

export function readCurrency(raw: string | null): Currency {
  return raw === 'USD' || raw === 'EUR' ? raw : 'BRL';
}

export function readMethod(raw: string | null, currency: Currency): Method {
  const methods = CURRENCIES[currency].methods;
  return methods.includes(raw as Method) ? (raw as Method) : methods[0];
}

export function readOrigin(raw: string | null): Origin {
  return raw === 'own' || raw === 'company' ? raw : 'person';
}

export function parseAmount(raw: string): number {
  const trimmed = raw.trim();
  const usesDotAsDecimal = /^\d+\.\d{1,2}$/.test(trimmed);
  const normalized = usesDotAsDecimal ? trimmed : trimmed.replace(/\./g, '').replace(',', '.');
  const value = Number(normalized);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function formatAmountInput(amount: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function findReceiptById(id: string): Receipt | undefined {
  return RECEIPTS.find((receipt) => receipt.id === id);
}

export function listPendingReceipts(): Receipt[] {
  return RECEIPTS.filter((receipt) => receipt.status === 'under_review');
}

export function listMovements(): Receipt[] {
  return RECEIPTS.filter((receipt) => receipt.status !== 'under_review');
}

export function sumEstimatedUsd(receipts: Receipt[]): number {
  return receipts.reduce((total, receipt) => total + getEstimatedUsd(receipt), 0);
}
