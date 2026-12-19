'use client';

import { AgencyProvider, useAgency } from '@/context/AgencyContext';
import { LandingView } from '@/components/LandingView';
import { DashboardShell } from '@/components/DashboardShell';

function AppRouter() {
  const { view, bossMode } = useAgency();
  return view === 'landing' ? <LandingView /> : <DashboardShell />;
}

export default function Home() {
  return (
    <AgencyProvider>
      <AppRouter />
    </AgencyProvider>
  );
}