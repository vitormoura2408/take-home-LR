import Link from 'next/link';
import { RiArrowLeftDownFill, RiCheckLine, RiCloseLine, RiDownloadLine, RiTimeLine } from '@remixicon/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Flag } from '@/components/shared/flag';
import { MoneyTicker } from '@/components/shared/money-ticker';
import { MethodIcon } from '@/components/shared/method-avatar';
import { CopyButton } from '@/components/shared/copy-button';
import { cn } from '@/lib/utils';
import { METHODS } from '../constants';
import type { Receipt } from '../schemas';
import { formatAmountInput, formatDateTime, formatMoney, formatRate, getEstimatedUsd } from '../utils';

interface ReceiptDetailProps {
  receipt: Receipt;
}

const STATUS = {
  under_review: { label: 'Em análise', className: 'bg-warning/12 text-warning', Icon: RiTimeLine },
  cleared: { label: 'Disponível', className: 'bg-success/12 text-success', Icon: RiCheckLine },
  reversed: { label: 'Revertido', className: 'bg-danger/12 text-danger', Icon: RiCloseLine },
} as const;

export function ReceiptDetail({ receipt }: ReceiptDetailProps) {
  const status = STATUS[receipt.status];
  const headlineValue = receipt.status === 'cleared' && receipt.amountUsd !== null ? receipt.amountUsd : getEstimatedUsd(receipt);
  const headlinePrefix = receipt.status === 'cleared' ? '+ ' : '≈ ';
  const repeatHref = `/receber?currency=${receipt.currency}&amount=${encodeURIComponent(formatAmountInput(receipt.amountSource))}`;

  const sender = [
    { label: 'Nome', value: receipt.senderName },
    { label: 'Documento', value: receipt.senderDocument },
    { label: 'Instituição', value: receipt.senderInstitution },
    { label: 'País', value: receipt.senderCountry },
    { label: 'Referência do pagador', value: receipt.reference },
  ];
  const trace = [
    { label: 'ID do recebimento', value: receipt.id },
    { label: 'Comprovante do banco (trace)', value: receipt.traceId },
    { label: 'Dados usados', value: `${receipt.depositRef} · uso único` },
  ];

  return (
    <div className='flex flex-1 flex-col justify-end bg-black/50'>
      <div className='flex h-[788px] flex-col overflow-hidden rounded-t-lg bg-card'>
        <div className='flex flex-col items-center gap-2 px-4 pt-2'>
          <span aria-hidden='true' className='h-1 w-10 rounded-full bg-[#4a4a5a]' />
          <div className='flex h-12 w-full items-center'>
            <h1 className='flex-1 text-lg leading-6 font-bold'>Recebimento</h1>
            <Link href='/' aria-label='Fechar' className='press inline-flex size-10 items-center justify-center rounded-full'>
              <RiCloseLine size={24} aria-hidden='true' />
            </Link>
          </div>
        </div>

        <div className='flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-2'>
          <div className='flex flex-col gap-2'>
            <div className='flex items-center gap-2'>
              <Badge className={cn('h-6 rounded-sm px-2 text-xs font-semibold', status.className)}>
                <status.Icon aria-hidden='true' />
                {status.label}
              </Badge>
              <span className='text-xs leading-4 text-text-3'>
                {formatDateTime(receipt.clearedAt ?? receipt.receivedAt)}
              </span>
            </div>
            <MoneyTicker
              value={headlineValue}
              currency='USD'
              prefix={headlinePrefix}
              className={cn(
                'text-4xl leading-10 font-bold',
                receipt.status === 'cleared' ? 'text-success' : receipt.status === 'reversed' ? 'text-text-4 line-through' : 'text-text-2',
              )}
            />
            <span className='inline-flex items-center gap-2 text-sm leading-5 text-text-2'>
              <Flag currency={receipt.currency} size={20} />
              {formatMoney(receipt.amountSource, receipt.currency)}
              {receipt.finalRate !== null
                ? ` convertidos a ${formatRate(receipt.finalRate)}`
                : receipt.status === 'reversed'
                  ? ' nunca entraram no saldo'
                  : ' aguardando confirmação'}
            </span>
          </div>

          <div className='flex flex-col gap-2 rounded-lg bg-surface-2 p-4'>
            <span className='text-xs leading-4 text-text-3'>Cotação</span>
            <div className='flex justify-between gap-2 text-sm leading-5 text-text-2'>
              <span>Na chegada, {formatDateTime(receipt.receivedAt)}</span>
              <span>
                {formatRate(receipt.quoteRate)} · ≈ {formatMoney(getEstimatedUsd(receipt), 'USD')}
              </span>
            </div>
            {receipt.finalRate !== null && receipt.amountUsd !== null && receipt.clearedAt ? (
              <div className='flex justify-between gap-2 text-sm leading-5 font-semibold'>
                <span>Na confirmação, {formatDateTime(receipt.clearedAt)}</span>
                <span>
                  {formatRate(receipt.finalRate)} · {formatMoney(receipt.amountUsd, 'USD')}
                </span>
              </div>
            ) : (
              <div className='text-sm leading-5 text-text-3'>
                {receipt.status === 'reversed' ? 'Revertido pelo banco antes de liquidar.' : 'Taxa final definida quando o banco confirmar.'}
              </div>
            )}
          </div>

          <section className='flex flex-col gap-2'>
            <h2 className='text-sm leading-5 font-semibold text-text-3'>Quem enviou</h2>
            <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-background'>
              {sender.map((field) => (
                <div key={field.label} className='flex min-h-14 items-center gap-3 px-4 py-3 shadow-[inset_0_-1px_0_#181826]'>
                  <span className='flex-1 text-sm leading-5 text-text-3'>{field.label}</span>
                  <span className='text-right text-sm leading-5 font-semibold break-all'>{field.value}</span>
                </div>
              ))}
              <div className='flex min-h-14 items-center gap-3 px-4 py-3'>
                <span className='flex-1 text-sm leading-5 text-text-3'>Meio</span>
                <span className='inline-flex items-center gap-2 text-sm leading-5 font-semibold'>
                  <MethodIcon method={receipt.method} />
                  {METHODS[receipt.method].label}
                </span>
              </div>
            </div>
          </section>

          <section className='flex flex-col gap-2'>
            <h2 className='text-sm leading-5 font-semibold text-text-3'>Rastreio</h2>
            <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-background'>
              {trace.map((field) => (
                <div key={field.label} className='flex min-h-14 items-center gap-3 py-3 pr-2 pl-4 shadow-[inset_0_-1px_0_#181826]'>
                  <span className='flex min-w-0 flex-1 flex-col gap-1'>
                    <span className='text-xs leading-4 text-text-3'>{field.label}</span>
                    <span className='text-sm leading-5 font-semibold break-all'>{field.value}</span>
                  </span>
                  <CopyButton value={field.value} label={field.label} />
                </div>
              ))}
            </div>
          </section>

          <section className='flex flex-col gap-2'>
            <h2 className='text-sm leading-5 font-semibold text-text-3'>Linha do tempo</h2>
            <div className='flex flex-col gap-4 rounded-lg border border-border bg-background p-4'>
              <TimelineItem color='bg-warning' title='Chegou e entrou em análise' detail={`${formatDateTime(receipt.receivedAt)} · banco avisou o recebimento`} />
              {receipt.status === 'cleared' && receipt.clearedAt && receipt.amountUsd !== null ? (
                <TimelineItem color='bg-success' title='Confirmado e creditado' detail={`${formatDateTime(receipt.clearedAt)} · ${formatMoney(receipt.amountUsd, 'USD')} entrou no saldo`} />
              ) : null}
              {receipt.status === 'reversed' ? (
                <TimelineItem color='bg-danger' title='Revertido pelo banco' detail='Nunca entrou no saldo' />
              ) : null}
            </div>
          </section>
          <div className='h-2' />
        </div>

        <div className='flex flex-col gap-2 px-4 pt-4 pb-10'>
          <Button variant='secondary' className='press h-12 w-full rounded-md text-base font-medium'>
            <RiDownloadLine className='size-5' aria-hidden='true' />
            Baixar comprovante
          </Button>
          <Button
            variant='outline'
            nativeButton={false}
          render={<Link href={repeatHref} />}
            className='press h-12 w-full rounded-md border-surface-3 bg-transparent text-base font-medium'
          >
            <RiArrowLeftDownFill className='size-5' aria-hidden='true' />
            Repetir recebimento
          </Button>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ color, title, detail }: { color: string; title: string; detail: string }) {
  return (
    <div className='flex items-start gap-3'>
      <span className={cn('mt-2 size-2 shrink-0 rounded-full', color)} />
      <span className='flex flex-col gap-1'>
        <span className='text-sm leading-5 font-semibold'>{title}</span>
        <span className='text-xs leading-4 text-text-3'>{detail}</span>
      </span>
    </div>
  );
}
