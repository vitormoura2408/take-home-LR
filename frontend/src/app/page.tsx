import { TabBar } from '@/components/shared/tab-bar';
import {
  AVAILABLE_BALANCE_USD,
  BalanceHero,
  MovementsList,
  PendingStack,
  listMovements,
  listPendingReceipts,
} from '@/features/receive';

export default function HomePage() {
  return (
    <>
      <div className='flex flex-1 flex-col overflow-y-auto'>
        <BalanceHero availableUsd={AVAILABLE_BALANCE_USD} />
        <div className='flex flex-col gap-6 px-4 pb-2'>
          <PendingStack receipts={listPendingReceipts()} />
          <MovementsList receipts={listMovements()} />
        </div>
      </div>
      <TabBar active='home' />
    </>
  );
}
