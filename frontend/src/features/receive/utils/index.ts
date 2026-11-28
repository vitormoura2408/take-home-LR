import { CURRENCIES, RECEIPTS } from '../constants';
import type { Currency, Method, Receipt } from '../schemas';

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
  const date = new Date(iso);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
}

export function formatDateTime(iso: string): string {
  return `${formatDate(iso)}, ${timeFormatter.format(new Date(iso))}`;
}

export function formatCountdown(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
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

export function parseAmount(raw: string): number {
  const normalized = raw.replace(/\./g, '').replace(',', '.');
  const value = Number(normalized);
  return Number.isFinite(value) ? value : 0;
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
