'use client';

import { PropsWithChildren } from 'react';
import { usePathname } from 'next/navigation';

export default function AppMain({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return <main className={isHome ? '' : 'pt-24'}>{children}</main>;
}
