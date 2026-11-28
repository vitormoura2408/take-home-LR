'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { RiAlertLine, RiShareLine } from '@remixicon/react';
import { Button } from '@/components/ui/button';
import { Flag } from '@/components/shared/flag';
import { MethodIcon } from '@/components/shared/method-avatar';
import { CopyButton } from '@/components/shared/copy-button';
import { METHODS, ORIGINS } from '../constants';
import type { Method, Origin } from '../schemas';
import { formatMoney, parseAmount, readCurrency, readMethod, readOrigin } from '../utils';

const ORIGIN_RULES: Record<Origin, { code: string; payer: string; warning: string }> = {
  own: {
    code: 'P',
    payer: 'Só uma conta no seu nome',
    warning: 'Transferências de outra titularidade voltam para a origem.',
  },
  person: {
    code: 'F',
    payer: 'Uma pessoa física',
    warning: 'O nome de quem pagou aparece no recebimento.',
  },
  company: {
    code: 'J',
    payer: 'Uma empresa, com nota ou invoice',
    warning: 'Guarde a nota ou invoice: ela pode ser pedida na análise.',
  },
};

function buildFields(method: Method, origin: Origin, depositRef: string) {
  const payer = { label: 'Quem pode pagar', value: ORIGIN_RULES[origin].payer };
  if (method === 'PIX') {
    return [
      { label: 'Chave Pix (uso único)', value: `7f2c41ab-0c5e-4c1a-9a3b-${depositRef.replace(/-/g, '')}` },
      { label: 'Favorecido', value: 'Órbita Pagamentos Ltda' },
      { label: 'CNPJ', value: '12.345.678/0001-90' },
      { label: 'Instituição', value: 'Órbita IP · 0001 · 71ba0c-9' },
      { label: 'Referência', value: depositRef },
      payer,
    ];
  }
  if (method === 'SEPA') {
    return [
      { label: 'IBAN (uso único)', value: `DE89 3704 0044 0532 ${depositRef.slice(4, 9)}0 00` },
      { label: 'BIC', value: 'ORBIDEFFXXX' },
      { label: 'Favorecido', value: 'Orbita Payments GmbH' },
      { label: 'Referência', value: depositRef },
      payer,
    ];
  }
  return [
    { label: 'Account number (uso único)', value: `8831 00${depositRef.slice(4, 9)}` },
    { label: method === 'ACH' ? 'Routing number' : 'SWIFT / BIC', value: method === 'ACH' ? '026073150' : 'ORBIUS33XXX' },
    { label: 'Beneficiary', value: 'Orbita Payments Inc' },
    { label: 'Referência', value: depositRef },
    payer,
  ];
}

export function BankDetails() {
  const params = useSearchParams();
  const currency = readCurrency(params.get('currency'));
  const method = readMethod(params.get('method'), currency);
  const origin = readOrigin(params.get('origin'));
  const amount = parseAmount(params.get('amount') ?? '1250,00');
  const [copiedAll, setCopiedAll] = useState(false);
  const depositRef = `ORB-7K2Q9-${ORIGIN_RULES[origin].code}`;
  const fields = buildFields(method, origin, depositRef);
  const originLabel = ORIGINS.find((option) => option.id === origin)?.title.toLowerCase() ?? 'outra pessoa';

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(fields.map((field) => `${field.label}: ${field.value}`).join('\n'));
    } catch {}
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1600);
  }

  return (
    <>
      <div className='flex flex-1 flex-col gap-4 overflow-y-auto px-4 pt-2'>
        <div className='flex flex-col gap-1'>
          <span className='text-xs leading-4 text-text-3'>Este recebimento</span>
          <div className='flex items-center gap-3'>
            <Flag currency={currency} size={32} />
            <span className='text-4xl leading-10 font-bold'>{formatMoney(amount, currency)}</span>
          </div>
          <span className='inline-flex items-center gap-2 text-sm leading-5 text-text-2'>
            <MethodIcon method={method} />
            {METHODS[method].label} · de {originLabel}
          </span>
        </div>

        <div role='note' className='flex gap-3 rounded-lg border border-warning/40 bg-warning/12 p-4'>
          <RiAlertLine className='mt-0.5 size-5 shrink-0 text-warning' aria-hidden='true' />
          <span className='text-sm leading-5'>
            <strong className='font-bold'>Válido para um recebimento só.</strong>{' '}
            <span className='text-text-2'>
              Não salve nem reutilize estes dados. {ORIGIN_RULES[origin].warning}
            </span>
          </span>
        </div>

        <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-card'>
          {fields.map((field) => (
            <div
              key={field.label}
              className='flex min-h-16 items-center gap-3 py-3 pr-2 pl-4 shadow-[inset_0_-1px_0_#181826]'
            >
              <div className='flex min-w-0 flex-1 flex-col gap-1'>
                <span className='text-xs leading-4 text-text-3'>{field.label}</span>
                <span className='text-base leading-6 font-semibold break-all'>{field.value}</span>
              </div>
              <CopyButton value={field.value} label={field.label} />
            </div>
          ))}
        </div>
      </div>

      <div className='flex flex-col gap-2 px-4 pt-4 pb-10'>
        <Button onClick={copyAll} className='press h-12 w-full rounded-md text-base font-bold active:bg-[#5823db]'>
          {copiedAll ? 'Copiado' : 'Copiar tudo'}
        </Button>
        <Button variant='secondary' disabled className='press h-12 w-full rounded-md text-base font-medium disabled:opacity-70'>
          <RiShareLine className='size-5' aria-hidden='true' />
          Compartilhar
        </Button>
      </div>
    </>
  );
}
