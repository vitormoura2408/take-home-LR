import {
  RiArrowLeftRightFill,
  RiBankLine,
  RiGlobalLine,
  RiMoneyEuroBoxLine,
  type RemixiconComponentType,
} from '@remixicon/react';
import { PixOutlineIcon } from '@/components/ui/pix-icon';
import type { Method } from '@/features/receive/schemas';

export const TRANSFER_METHOD_ICONS: Record<Method, RemixiconComponentType> = {
  PIX: PixOutlineIcon,
  ACH: RiBankLine,
  WIRE: RiArrowLeftRightFill,
  SWIFT: RiGlobalLine,
  SEPA: RiMoneyEuroBoxLine,
};

export function getTransferMethodIcon(method: Method): RemixiconComponentType {
  return TRANSFER_METHOD_ICONS[method];
}
