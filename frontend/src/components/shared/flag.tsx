import Image from 'next/image';
import { cn } from '@/lib/utils';
import { CURRENCIES } from '@/features/receive/constants';
import type { Currency } from '@/features/receive/schemas';

interface FlagProps {
  currency: Currency;
  size?: 16 | 20 | 24 | 32;
  className?: string;
}

export function Flag({ currency, size = 24, className }: FlagProps) {
  return (
    <Image
      src={CURRENCIES[currency].flag}
      alt=''
      width={size}
      height={size}
      className={cn('shrink-0 rounded-full object-cover', className)}
      style={{ width: size, height: size }}
    />
  );
}
