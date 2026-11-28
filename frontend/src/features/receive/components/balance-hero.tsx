import Link from 'next/link';
import { RiArrowLeftDownFill, RiArrowRightUpLine } from '@remixicon/react';
import { Button } from '@/components/ui/button';
import { MoneyTicker } from '@/components/shared/money-ticker';
import { HomeHeader } from './home-header';

interface BalanceHeroProps {
  availableUsd: number;
}

export function BalanceHero({ availableUsd }: BalanceHeroProps) {
  return (
    <section className='flex flex-col gap-4 bg-[linear-gradient(180deg,rgba(115,49,255,0.28)_0%,rgba(115,49,255,0.08)_60%,rgba(6,6,19,0)_100%)] px-4 pt-14 pb-6'>
      <HomeHeader />
      <div className='flex flex-col gap-2 pt-8 pb-6'>
        <span className='text-sm leading-5 text-text-2'>Saldo disponível</span>
        <MoneyTicker value={availableUsd} currency='USD' className='text-5xl leading-14 font-bold tracking-[-0.5px]' />
      </div>
      <div className='flex gap-2'>
        <Button
          nativeButton={false}
          render={<Link href='/receber' />}
          className='press h-12 flex-1 rounded-md text-base font-bold active:bg-[#5823db]'
        >
          <RiArrowLeftDownFill className='size-5' aria-hidden='true' />
          Receber
        </Button>
        <Button variant='secondary' disabled className='press h-12 flex-1 rounded-md text-base font-medium disabled:opacity-70'>
          <RiArrowRightUpLine className='size-5' aria-hidden='true' />
          Sacar
        </Button>
      </div>
    </section>
  );
}
