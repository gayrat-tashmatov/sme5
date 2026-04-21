'use client';

import { useStore } from '@/lib/store';
import { GuestCabinet } from '@/components/cabinet/GuestCabinet';
import { EntrepreneurCabinet } from '@/components/cabinet/EntrepreneurCabinet';
import { HokimCabinet } from '@/components/cabinet/HokimCabinet';
import { AdminCabinet } from '@/components/cabinet/AdminCabinet';

export default function CabinetPage() {
  const role = useStore((s) => s.role);
  if (role === 'guest')        return <GuestCabinet />;
  if (role === 'entrepreneur') return <EntrepreneurCabinet />;
  if (role === 'hokim')        return <HokimCabinet />;
  if (role === 'admin')        return <AdminCabinet />;
  return <GuestCabinet />;
}
