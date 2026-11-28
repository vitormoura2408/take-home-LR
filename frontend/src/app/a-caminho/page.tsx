import { ScreenHeader } from '@/components/shared/screen-header';
import { PendingList, listPendingReceipts } from '@/features/receive';

export default function PendingPage() {
  return (
    <>
      <ScreenHeader title='A caminho' backHref='/' />
      <PendingList receipts={listPendingReceipts()} />
    </>
  );
}
