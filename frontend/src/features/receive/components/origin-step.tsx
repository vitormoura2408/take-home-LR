'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { RiCheckLine } from '@remixicon/react';
import { Button } from '@/components/ui/button';
import { Flag } from '@/components/shared/flag';
import { MethodIcon } from '@/components/shared/method-avatar';
import { cn } from '@/lib/utils';
import { METHODS, ORIGINS } from '../constants';
import type { Origin } from '../schemas';
import { formatMoney, parseAmount, readCurrency, readMethod, readOrigin } from '../utils';

export function OriginStep() {
  const params = useSearchParams();
  const currency = readCurrency(params.get('currency'));
  const method = readMethod(params.get('method'), currency);
  const amount = parseAmount(params.get('amount') ?? '1250,00');
  const [origin, setOrigin] = useState<Origin>(() => readOrigin(params.get('origin')));
  const nextHref = `/receber/dados?amount=${encodeURIComponent(params.get('amount') ?? '')}&currency=${currency}&method=${method}&origin=${origin}`;

  return (
    <>
      <div className='flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-2'>
        <div className='flex h-14 items-center gap-3 rounded-lg border border-border bg-card px-4'>
          <Flag currency={currency} size={24} />
          <span className='flex-1 text-base leading-6 font-semibold'>{formatMoney(amount, currency)}</span>
          <span className='inline-flex items-center gap-2 text-sm leading-5 text-text-2'>
            <MethodIcon method={method} />
            {METHODS[method].label}
          </span>
        </div>

        <div role='radiogroup' aria-label='De onde vem o dinheiro' className='flex flex-col gap-2'>
          {ORIGINS.map((option) => {
            const selected = option.id === origin;
            return (
              <button
                key={option.id}
                type='button'
                role='radio'
                aria-checked={selected}
                onClick={() => setOrigin(option.id)}
                className={cn(
                  'press flex min-h-[72px] w-full items-center gap-3 rounded-lg border bg-card p-4 text-left',
                  selected ? 'border-primary' : 'border-border',
                )}
              >
                <span className='flex min-w-0 flex-1 flex-col gap-1'>
                  <span className='text-base leading-6 font-semibold'>{option.title}</span>
                  <span className='text-xs leading-4 text-text-3'>{option.subtitle}</span>
                </span>
                <span
                  className={cn(
                    'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
                    selected ? 'bg-primary' : 'border-2 border-[#4a4a5a]',
                  )}
                >
                  {selected ? <RiCheckLine className='size-3 text-foreground' aria-hidden='true' /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className='flex flex-col gap-2 px-4 pt-4 pb-10'>
        <Button
          nativeButton={false}
          render={<Link href={nextHref} />}
          className='press h-12 w-full rounded-md text-base font-bold active:bg-[#5823db]'
        >
          Continuar
        </Button>
      </div>
    </>
  );
}
