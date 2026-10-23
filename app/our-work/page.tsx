'use client';

import dynamic from 'next/dynamic';
import EditorialHeader from '@/src/components/sections/EditorialHeader';
import EditorialFooter from '@/src/components/sections/EditorialFooter';
import OurWork from '@/src/components/sections/OurWork';

const CustomCursor = dynamic(() => import('@/src/components/layout/CustomCursor'), { ssr: false });
const SmoothScrollProvider = dynamic(() => import('@/src/components/layout/SmoothScrollProvider'), { ssr: false });

export default function OurWorkPage() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <EditorialHeader darkMode={false} />
      <main className="bg-white text-[#111111] min-h-screen">
        <OurWork />
      </main>
      <EditorialFooter />
      <div className="film-grain" aria-hidden="true" />
    </SmoothScrollProvider>
  );
}
