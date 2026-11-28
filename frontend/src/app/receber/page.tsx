import { Suspense } from 'react';
import { ScreenHeader } from '@/components/shared/screen-header';
import { AmountStep } from '@/features/receive';

export default function ReceivePage() {
  return (
    <>
      <ScreenHeader title='Receber' backHref='/' />
      <Suspense>
        <AmountStep />
      </Suspense>
    </>
  );
}
