import { Suspense } from 'react';
import { ScreenHeader } from '@/components/shared/screen-header';
import { BankDetails } from '@/features/receive';

export default function BankDetailsPage() {
  return (
    <>
      <ScreenHeader title='Dados para receber' backHref='/receber/origem' />
      <Suspense>
        <BankDetails />
      </Suspense>
    </>
  );
}
