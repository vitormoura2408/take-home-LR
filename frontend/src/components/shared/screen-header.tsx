import Link from 'next/link';
import { RiArrowLeftSLine } from '@remixicon/react';

interface ScreenHeaderProps {
  title: string;
  backHref: string;
}

export function ScreenHeader({ title, backHref }: ScreenHeaderProps) {
  return (
    <header className='flex h-[104px] shrink-0 items-center gap-2 pt-14 pr-4 pb-2 pl-2'>
      <Link
        href={backHref}
        aria-label='Voltar'
        className='press inline-flex size-10 items-center justify-center rounded-full text-foreground'
      >
        <RiArrowLeftSLine size={24} aria-hidden='true' />
      </Link>
      <h1 className='text-lg leading-6 font-bold'>{title}</h1>
    </header>
  );
}
