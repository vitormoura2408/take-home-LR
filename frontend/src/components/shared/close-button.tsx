'use client';

import { useRouter } from 'next/navigation';
import { RiCloseLine } from '@remixicon/react';

export function CloseButton() {
  const router = useRouter();

  function closeScreen() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push('/');
  }

  return (
    <button
      type='button'
      onClick={closeScreen}
      aria-label='Fechar'
      className='press inline-flex size-10 items-center justify-center rounded-full'
    >
      <RiCloseLine size={24} aria-hidden='true' />
    </button>
  );
}
