
"use client";

import React, { useState, useEffect } from 'react';
import { Fingerprint, ScanFace, ShieldCheck, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface BiometricLockProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

export function BiometricLock({ onUnlock, isUnlocked }: BiometricLockProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    // Simulate a biometric scan delay
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      setTimeout(() => {
        onUnlock();
      }, 800);
    }, 1500);
  };

  if (isUnlocked) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="w-full max-w-sm border-none shadow-2xl bg-card/90 backdrop-blur-xl">
        <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
          <div className="relative">
            <div className={cn(
              "p-6 rounded-full bg-secondary/50 transition-all duration-500",
              isScanning && "scale-110 bg-primary/20",
              scanComplete && "bg-emerald-500/20"
            )}>
              {scanComplete ? (
                <ShieldCheck className="w-16 h-16 text-emerald-500 animate-in zoom-in duration-300" />
              ) : isScanning ? (
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
              ) : (
                <Fingerprint className="w-16 h-16 text-muted-foreground" />
              )}
            </div>
            {!isScanning && !scanComplete && (
              <div className="absolute -bottom-2 -right-2 p-1.5 bg-background border rounded-lg shadow-sm">
                <ScanFace className="w-4 h-4 text-muted-foreground" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-headline font-bold">Wallet Locked</h3>
            <p className="text-sm text-muted-foreground">
              Confirm your identity using biometrics to access your SovereignID wallet.
            </p>
          </div>

          <Button 
            onClick={handleSimulateScan} 
            disabled={isScanning || scanComplete}
            className="w-full h-12 rounded-xl gap-2 text-lg font-headline"
          >
            {isScanning ? "Scanning..." : scanComplete ? "Identity Verified" : "Authenticate"}
          </Button>

          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            <Lock className="w-3 h-3" />
            <span>Secure Hardware Enclave</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
