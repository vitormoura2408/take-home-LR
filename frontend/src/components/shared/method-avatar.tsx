import { cn } from '@/lib/utils';
import { TRANSFER_METHOD_ICONS } from '@/lib/constants/transaction-icons';
import type { Method } from '@/features/receive/schemas';

interface MethodIconProps {
  method: Method;
  size?: number;
  className?: string;
}

export function MethodIcon({ method, size = 24, className }: MethodIconProps) {
  const Icon = TRANSFER_METHOD_ICONS[method];
  return <Icon size={size} className={className} aria-hidden='true' />;
}

interface MethodAvatarProps {
  method: Method;
  muted?: boolean;
  className?: string;
}

export function MethodAvatar({ method, muted = false, className }: MethodAvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-2',
        muted ? 'text-text-4' : 'text-foreground',
        className,
      )}
    >
      <MethodIcon method={method} />
    </span>
  );
}
