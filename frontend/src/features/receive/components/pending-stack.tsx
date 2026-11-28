import Link from 'next/link';
import { RiArrowRightSLine } from '@remixicon/react';
import { MethodAvatar } from '@/components/shared/method-avatar';
import type { Receipt } from '../schemas';
import { formatMoney, getEstimatedUsd, sumEstimatedUsd } from '../utils';

interface PendingStackProps {
  receipts: Receipt[];
}

export function PendingStack({ receipts }: PendingStackProps) {
  if (receipts.length === 0) return null;
  const [first, second, ...rest] = receipts;

  return (
    <Link href='/a-caminho' className='press flex flex-col'>
      <div className='relative z-30 flex min-h-16 items-center gap-3 rounded-lg border border-border bg-card py-3 pr-2 pl-4'>
        <MethodAvatar method={first.method} />
        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <span className='truncate text-base leading-6 font-semibold'>{first.senderName}</span>
          <span className='truncate text-xs leading-4 text-text-3'>
            {formatMoney(first.amountSource, first.currency)} · Em análise
          </span>
        </div>
        <div className='flex shrink-0 flex-col items-end gap-1'>
          <span className='text-sm leading-5 font-semibold text-text-2'>
            ≈ {formatMoney(getEstimatedUsd(first), 'USD')}
          </span>
          <span className='text-xs leading-4 text-text-3'>A caminho · {receipts.length}</span>
        </div>
        <RiArrowRightSLine className='size-5 shrink-0 text-text-3' aria-hidden='true' />
      </div>
      {second ? (
        <div className='relative z-20 -mt-2 mx-2 flex h-10 items-center justify-between gap-3 rounded-b-lg border border-t-0 border-border bg-[#111119] px-4 pt-3 pb-1'>
          <span className='truncate text-sm leading-5 font-medium text-text-2'>
            {second.senderName} · {formatMoney(second.amountSource, second.currency)}
          </span>
          <span className='shrink-0 text-sm leading-5 font-semibold text-text-3'>
            ≈ {formatMoney(getEstimatedUsd(second), 'USD')}
          </span>
        </div>
      ) : null}
      {rest.length > 0 ? (
        <div className='relative z-10 -mt-2 mx-4 flex h-10 items-center justify-between gap-3 rounded-b-lg border border-t-0 border-border bg-[#0c0c16] px-4 pt-3 pb-1'>
          <span className='truncate text-sm leading-5 font-medium text-text-2'>
            E mais {rest.length} {rest.length === 1 ? 'transação' : 'transações'}
          </span>
          <span className='shrink-0 text-sm leading-5 font-semibold text-text-3'>
            ≈ {formatMoney(sumEstimatedUsd(rest), 'USD')}
          </span>
        </div>
      ) : null}
    </Link>
  );
}
