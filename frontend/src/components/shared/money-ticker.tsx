'use client';

import { NumberTicker } from '@/components/ui/number-ticker';
import { formatMoney } from '@/features/receive/utils';
import type { Currency } from '@/features/receive/schemas';

interface MoneyTickerProps {
  value: number;
  currency: Currency;
  prefix?: string;
  className?: string;
}

export function MoneyTicker({ value, currency, prefix = '', className }: MoneyTickerProps) {
  return (
    <NumberTicker
      value={value}
      decimalPlaces={2}
      format={(current) => `${prefix}${formatMoney(current, currency)}`}
      className={className}
    />
  );
}
