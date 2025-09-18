
"use client";
import type { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react'; // Keep useState and useEffect if mounted is still used for children

// This layout is for sponsor-specific dashboard pages.
// Navigation is now handled by the main AppLayout's Sheet.
// This component primarily ensures role protection and renders children.

export default function SponsorLayout({ children }: { children: ReactNode }) {
  const { user, role, loading, initialLoadComplete } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Loading and access control checks are largely handled by AuthContext
  // and potentially a higher-level layout.

  if (loading || !initialLoadComplete) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading sponsor portal content...</p>
      </div>
    );
  }

  // Fallback display if routing/AuthContext checks don't redirect.
  if (!user || role !== 'sponsor') {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Access Denied. You must be a sponsor.</p>
      </div>
    );
  }
  
  // Children are rendered within the <main> tag of AppLayout
  return <>{mounted ? children : null}</>;
}

