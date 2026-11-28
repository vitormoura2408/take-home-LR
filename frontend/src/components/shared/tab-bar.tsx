import Link from 'next/link';
import { RiArrowLeftDownFill, RiHome5Line, RiSendPlaneLine } from '@remixicon/react';
import { cn } from '@/lib/utils';

interface TabBarProps {
  active: 'home' | 'receive' | 'send';
}

const TABS = [
  { id: 'home', label: 'Home', href: '/', icon: RiHome5Line },
  { id: 'receive', label: 'Receber', href: '/receber', icon: RiArrowLeftDownFill },
  { id: 'send', label: 'Enviar', href: null, icon: RiSendPlaneLine },
] as const;

export function TabBar({ active }: TabBarProps) {
  return (
    <nav
      aria-label='Principal'
      className='flex shrink-0 bg-background px-4 pt-2 pb-8 shadow-[inset_0_1px_0_#181826]'
    >
      {TABS.map((tab) => {
        const className = cn(
          'flex h-12 flex-1 flex-col items-center justify-center gap-1 text-xs leading-4 font-medium',
          tab.id === active ? 'text-foreground' : 'text-text-3',
        );
        if (tab.href === null) {
          return (
            <span key={tab.id} aria-disabled='true' className={className}>
              <tab.icon size={24} aria-hidden='true' />
              {tab.label}
            </span>
          );
        }
        return (
          <Link key={tab.id} href={tab.href} className={className}>
            <tab.icon size={24} aria-hidden='true' />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
