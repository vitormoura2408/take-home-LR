import { Suspense } from 'react';
import { ScreenHeader } from '@/components/shared/screen-header';
import { OriginStep } from '@/features/receive';

export default function OriginPage() {
  return (
    <>
      <ScreenHeader title='De onde vem o dinheiro' backHref='/receber' />
      <Suspense>
        <OriginStep />
      </Suspense>
    </>
  );
}
