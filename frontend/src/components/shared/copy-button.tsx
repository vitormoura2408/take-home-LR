'use client';

import { useState } from 'react';
import { RiCheckLine, RiFileCopyLine } from '@remixicon/react';
import { Button } from '@/components/ui/button';

interface CopyButtonProps {
  value: string;
  label: string;
}

export function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <Button
      variant='ghost'
      size='icon'
      aria-label={`Copiar ${label}`}
      onClick={copy}
      className='press size-10 rounded-md text-text-2'
    >
      {copied ? (
        <RiCheckLine className='size-5 text-success' aria-hidden='true' />
      ) : (
        <RiFileCopyLine className='size-5' aria-hidden='true' />
      )}
    </Button>
  );
}
