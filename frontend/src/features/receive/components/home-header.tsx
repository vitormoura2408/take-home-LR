import { RiNotification3Line, RiSearchLine, RiUser3Line } from '@remixicon/react';
import { Button } from '@/components/ui/button';

export function HomeHeader() {
  return (
    <div className='flex h-10 items-center gap-3'>
      <Button
        variant='secondary'
        size='icon'
        aria-label='Perfil'
        className='press size-10 rounded-full border border-border'
      >
        <RiUser3Line className='size-5' aria-hidden='true' />
      </Button>
      <label className='flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-3 text-text-3'>
        <RiSearchLine className='size-5 shrink-0' aria-hidden='true' />
        <input
          type='search'
          placeholder='Buscar'
          aria-label='Buscar'
          className='min-w-0 flex-1 bg-transparent text-base leading-6 text-foreground outline-none placeholder:text-text-3'
        />
      </label>
      <Button variant='ghost' size='icon' aria-label='Notificações' className='press size-10 rounded-full'>
        <RiNotification3Line className='size-6' aria-hidden='true' />
      </Button>
    </div>
  );
}
