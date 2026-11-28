import type { Receipt } from '../schemas';
import { MoneyTicker } from '@/components/shared/money-ticker';
import { sumEstimatedUsd } from '../utils';
import { ReceiptRow } from './receipt-row';

interface PendingListProps {
  receipts: Receipt[];
}

export function PendingList({ receipts }: PendingListProps) {
  return (
    <div className='flex flex-1 flex-col gap-6 overflow-y-auto px-4 pt-2'>
      <div className='flex flex-col gap-1 py-2'>
        <span className='text-sm leading-5 text-text-3'>Estimado em dólar</span>
        <MoneyTicker value={sumEstimatedUsd(receipts)} currency='USD' prefix='≈ ' className='text-4xl leading-10 font-bold text-text-2' />
        <span className='text-xs leading-4 text-text-3'>
          {receipts.length} recebimentos em análise. Entram no saldo quando o banco confirmar.
        </span>
      </div>
      <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-card'>
        {receipts.map((receipt) => (
          <ReceiptRow key={receipt.id} receipt={receipt} />
        ))}
      </div>
    </div>
  );
}
