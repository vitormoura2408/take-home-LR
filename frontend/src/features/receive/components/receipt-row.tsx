import Link from 'next/link';
import { Flag } from '@/components/shared/flag';
import { MethodAvatar } from '@/components/shared/method-avatar';
import { cn } from '@/lib/utils';
import { METHODS } from '../constants';
import type { Receipt } from '../schemas';
import { formatDate, formatMoney, getEstimatedUsd } from '../utils';

interface ReceiptRowProps {
  receipt: Receipt;
}

export function ReceiptRow({ receipt }: ReceiptRowProps) {
  const reversed = receipt.status === 'reversed';
  const pending = receipt.status === 'under_review';
  const amount =
    receipt.amountUsd !== null
      ? `+ ${formatMoney(receipt.amountUsd, 'USD')}`
      : `≈ ${formatMoney(getEstimatedUsd(receipt), 'USD')}`;
  const tag = reversed ? 'Revertido pelo banco' : pending ? 'Em análise' : formatDate(receipt.receivedAt);

  return (
    <Link
      href={`/recebimentos/${receipt.id}`}
      className='flex min-h-16 items-center gap-3 px-4 py-3 shadow-[inset_0_-1px_0_#181826] active:bg-surface-3'
    >
      <MethodAvatar method={receipt.method} muted={reversed} />
      <span className='flex min-w-0 flex-1 flex-col gap-1'>
        <span className='truncate text-base leading-6 font-semibold'>{receipt.senderName}</span>
        <span className='inline-flex items-center gap-1 truncate text-xs leading-4 whitespace-nowrap text-text-3'>
          <Flag currency={receipt.currency} size={16} />
          {formatMoney(receipt.amountSource, receipt.currency)} · {METHODS[receipt.method].label}
          {pending || reversed ? ` · ${formatDate(receipt.receivedAt)}` : ''}
        </span>
      </span>
      <span className='flex shrink-0 flex-col items-end gap-1'>
        <span
          className={cn(
            'text-base leading-6 font-semibold',
            reversed ? 'text-text-4 line-through' : pending ? 'text-text-2' : 'text-success',
          )}
        >
          {amount}
        </span>
        <span className={cn('text-xs leading-4', reversed ? 'text-danger' : 'text-text-3')}>{tag}</span>
      </span>
    </Link>
  );
}
