import { notFound } from 'next/navigation';
import { ReceiptDetail, findReceiptById } from '@/features/receive';

interface ReceiptPageProps {
  params: Promise<{ id: string }>;
}

export default async function ReceiptPage({ params }: ReceiptPageProps) {
  const { id } = await params;
  const receipt = findReceiptById(id);
  if (!receipt) notFound();
  return <ReceiptDetail receipt={receipt} />;
}
