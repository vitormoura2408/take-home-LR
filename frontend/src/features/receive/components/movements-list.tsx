import { RiFilter3Line } from '@remixicon/react';
import { Button } from '@/components/ui/button';
import type { Receipt } from '../schemas';
import { ReceiptRow } from './receipt-row';

interface MovementsListProps {
  receipts: Receipt[];
}

export function MovementsList({ receipts }: MovementsListProps) {
  return (
    <section className='flex flex-col gap-2'>
      <div className='flex h-10 items-center'>
        <h2 className='flex-1 text-lg leading-6 font-bold'>Movimentações</h2>
        <Button variant='ghost' size='icon' aria-label='Filtrar' disabled className='press size-10 rounded-md text-text-2 disabled:opacity-100'>
          <RiFilter3Line className='size-6' aria-hidden='true' />
        </Button>
      </div>
      <div className='flex flex-col overflow-hidden rounded-lg border border-border bg-card'>
        {receipts.map((receipt) => (
          <ReceiptRow key={receipt.id} receipt={receipt} />
        ))}
      </div>
    </section>
  );
}
