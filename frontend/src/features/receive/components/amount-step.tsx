'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { RiArrowDownSLine, RiCheckLine, RiInformationLine, RiTimeLine } from '@remixicon/react';
import { Button } from '@/components/ui/button';
import { Flag } from '@/components/shared/flag';
import { MethodIcon } from '@/components/shared/method-avatar';
import { cn } from '@/lib/utils';
import { CURRENCIES, CURRENCY_ORDER, METHODS, QUOTE_TTL_SECONDS } from '../constants';
import type { Currency, Method } from '../schemas';
import {
  estimateUsd,
  formatAmountInput,
  formatCountdown,
  formatMoney,
  formatRate,
  getDefaultMethod,
  parseAmount,
} from '../utils';

const SYMBOL: Record<Currency, string> = { BRL: 'R$', USD: 'US$', EUR: '€' };

function readCurrency(raw: string | null): Currency {
  return raw === 'USD' || raw === 'EUR' ? raw : 'BRL';
}

export function AmountStep() {
  const params = useSearchParams();
  const [currency, setCurrency] = useState<Currency>(() => readCurrency(params.get('currency')));
  const [method, setMethod] = useState<Method>(() => getDefaultMethod(readCurrency(params.get('currency'))));
  const [rawAmount, setRawAmount] = useState(() => {
    const preset = parseAmount(params.get('amount') ?? '');
    return formatAmountInput(preset > 0 ? preset : 1250);
  });
  const [open, setOpen] = useState(false);
  const [seconds, setSeconds] = useState(QUOTE_TTL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : QUOTE_TTL_SECONDS));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  function pickCurrency(next: Currency) {
    setCurrency(next);
    setMethod(getDefaultMethod(next));
    setOpen(false);
    setSeconds(QUOTE_TTL_SECONDS);
  }

  const amount = parseAmount(rawAmount);
  const nextHref = `/receber/origem?amount=${encodeURIComponent(rawAmount)}&currency=${currency}&method=${method}`;

  return (
    <>
      <div className='flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-2'>
        <div className='flex flex-col gap-2 pt-4 pb-2'>
          <label htmlFor='amount' className='text-sm leading-5 text-text-3'>
            Quanto você vai receber
          </label>
          <div className='flex items-baseline gap-2'>
            <span className='text-2xl leading-8 font-bold text-text-2'>{SYMBOL[currency]}</span>
            <input
              id='amount'
              inputMode='decimal'
              value={rawAmount}
              onChange={(event) => setRawAmount(event.target.value)}
              onBlur={() => setRawAmount(formatAmountInput(amount))}
              className='min-w-0 flex-1 bg-transparent text-5xl leading-14 font-bold tracking-[-0.5px] outline-none'
            />
          </div>
          <div className='h-px bg-surface-3' />
          <div className='flex h-6 items-center gap-2'>
            <span className='flex-1 text-sm leading-5 text-text-2'>
              ≈ <strong className='font-semibold text-foreground'>{formatMoney(estimateUsd(amount, currency), 'USD')}</strong>{' '}
              · cotação {formatRate(CURRENCIES[currency].rateToUsd)}
            </span>
            <span className='inline-flex items-center gap-1 text-xs leading-4 text-text-3'>
              <RiTimeLine className='size-4' aria-hidden='true' />
              Válido por {formatCountdown(seconds)}
            </span>
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <span className='text-xs leading-4 text-text-3'>Moeda</span>
          <div className='flex gap-2'>
            {CURRENCY_ORDER.map((code) => (
              <button
                key={code}
                type='button'
                onClick={() => pickCurrency(code)}
                className={cn(
                  'press inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border bg-surface-2 text-base font-medium',
                  code === currency ? 'border-primary ring-1 ring-primary ring-inset' : 'border-surface-3',
                )}
              >
                <Flag currency={code} size={24} />
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <span className='text-xs leading-4 text-text-3'>Meio de pagamento</span>
          <button
            type='button'
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className='press flex h-14 w-full items-center gap-3 rounded-lg border border-border bg-card px-4 text-left'
          >
            <MethodIcon method={method} />
            <span className='flex flex-1 flex-col'>
              <span className='text-base leading-6 font-semibold'>{METHODS[method].label}</span>
              <span className='text-xs leading-4 text-text-3'>{METHODS[method].eta}</span>
            </span>
            <RiArrowDownSLine
              className={cn('size-5 text-text-3 transition-transform', open && 'rotate-180')}
              aria-hidden='true'
            />
          </button>
          {open ? (
            <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-card'>
              {CURRENCIES[currency].methods.map((option) => {
                return (
                  <button
                    key={option}
                    type='button'
                    onClick={() => {
                      setMethod(option);
                      setOpen(false);
                    }}
                    className='press flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left shadow-[inset_0_-1px_0_#181826]'
                  >
                    <MethodIcon method={option} />
                    <span className='flex flex-1 flex-col'>
                      <span className='text-base leading-6 font-semibold'>{METHODS[option].label}</span>
                      <span className='text-xs leading-4 text-text-3'>{METHODS[option].eta}</span>
                    </span>
                    {option === method ? <RiCheckLine className='size-5 text-primary' aria-hidden='true' /> : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className='flex items-center gap-3 rounded-lg border border-border bg-card p-4'>
          <RiInformationLine className='size-5 shrink-0 text-text-2' aria-hidden='true' />
          <p className='text-sm leading-5 text-text-2'>
            Você vai receber por <strong className='font-semibold text-foreground'>{METHODS[method].label}</strong>. O
            valor é automaticamente convertido para dólar quando for recebido.
          </p>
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
