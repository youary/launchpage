'use client';

import { useEffect } from 'react';
import { initToolbar } from '@stagewise/toolbar';
import NoSSR from './NoSSR';

export default function StageWiseToolbar() {
  return (
    <NoSSR>
      <StageWiseToolbarInner />
    </NoSSR>
  );
}

function StageWiseToolbarInner() {
  useEffect(() => {
    // Only initialize in development mode
    if (process.env.NODE_ENV === 'development') {
      const stagewiseConfig = {
        plugins: [],
      };
      
      // Initialize the toolbar
      initToolbar(stagewiseConfig);
    }
  }, []);

  // This component doesn't render anything visible
  return null;
} 