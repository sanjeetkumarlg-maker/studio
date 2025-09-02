
"use client";

import { useState, useEffect } from 'react';
import { Wifi, WifiOff, LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NetworkStatus() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline === null) {
    return (
      <div className="inline-flex items-center rounded-full border border-transparent bg-secondary text-secondary-foreground px-2.5 py-0.5 text-xs font-semibold">
        <LoaderCircle className="h-4 w-4 mr-2 animate-spin" />
        <span>Checking...</span>
      </div>
    );
  }

  return (
    <div className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
      isOnline 
        ? "border-transparent bg-accent text-accent-foreground" 
        : "border-transparent bg-destructive text-destructive-foreground"
    )}>
      {isOnline ? <Wifi className="h-4 w-4 mr-2" /> : <WifiOff className="h-4 w-4 mr-2" />}
      <span>{isOnline ? 'Network Connected' : 'Network Disconnected'}</span>
    </div>
  );
}
