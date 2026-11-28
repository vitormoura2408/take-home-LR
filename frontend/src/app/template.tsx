'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';

const navigation = { lastDepth: 1 };

function readDepth(pathname: string): number {
  return pathname.split('/').filter(Boolean).length + 1;
}

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const depth = readDepth(pathname);
  const isSheet = pathname.startsWith('/recebimentos/');
  const forward = depth >= navigation.lastDepth;

  useEffect(() => {
    navigation.lastDepth = depth;
  }, [depth]);

  const from = reduced
    ? { opacity: 0 }
    : isSheet
      ? { y: '100%' }
      : { x: forward ? '100%' : '-30%', opacity: forward ? 1 : 0.6 };

  return (
    <motion.div
      initial={from}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: isSheet ? 0.3 : 0.24, ease: [0.32, 0.72, 0, 1] }}
      className='flex min-h-dvh flex-1 flex-col bg-background'
    >
      {children}
    </motion.div>
  );
}
