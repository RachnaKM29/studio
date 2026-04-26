
"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { DIDCard } from '@/components/identity/DIDCard';
import { CredentialCard } from '@/components/identity/CredentialCard';
import { BiometricLock } from '@/components/identity/BiometricLock';
import { Button } from '@/components/ui/button';
import { Plus, WifiOff, Scan, ShieldAlert, Loader2, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import Link from 'next/link';
import { useUser } from '@/firebase';

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const ngoLogo1 = PlaceHolderImages.find(img => img.id === 'ngo-unhcr')?.imageUrl || '';
  const ngoLogo2 = PlaceHolderImages.find(img => img.id === 'ngo-redcross')?.imageUrl || '';

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const credentials = [
    {
      type: "Refugee Status Determination",
      issuer: "UNHCR",
      status: "Verified" as const,
      issueDate: "Jan 12, 2024",
      expiryDate: "Jan 12, 2025",
      logoUrl: ngoLogo1
    },
    {
      type: "Health Record & Immunization",
      issuer: "International Red Cross",
      status: "Verified" as const,
      issueDate: "Feb 05, 2024",
      logoUrl: ngoLogo2
    },
    {
      type: "Employment Authorization",
      issuer: "Ministry of Labour",
      status: "Pending" as const,
      issueDate: "Mar 01, 2024",
      logoUrl: "https://picsum.photos/seed/gov/100/100"
    }
  ];

  return (
    <AppShell>
      <BiometricLock onUnlock={() => setIsUnlocked(true)} isUnlocked={isUnlocked} />
      
      <div className={cn("space-y-8 transition-all duration-500", !isUnlocked && "blur-md pointer-events-none opacity-50")}>
        {/* Offline Warning (Simulated) */}
        <div className="flex items-center justify-between bg-accent/10 border border-accent/20 rounded-xl p-3">
          <div className="flex items-center gap-3">
            <WifiOff className="w-5 h-5 text-accent" />
            <span className="text-xs font-medium text-accent">Offline Mode: Wallet is fully operational</span>
          </div>
          <Badge variant="outline" className="text-[10px] border-accent/30 text-accent">SECURE STORAGE</Badge>
        </div>

        {/* Identity Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-lg font-headline font-bold">Identity Wallet</h2>
            <Button variant="link" size="sm" className="text-accent h-auto p-0">View All Details</Button>
          </div>
          <DIDCard />
        </section>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/share" className="w-full">
            <Button variant="secondary" className="w-full h-16 flex flex-col gap-1 items-center justify-center rounded-2xl bg-secondary/50 border-border/50 hover:bg-primary/20 hover:border-primary/50 group transition-all">
              <Scan className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-headline">Generate QR</span>
            </Button>
          </Link>
          <Link href="/emergency" className="w-full">
            <Button variant="secondary" className="w-full h-16 flex flex-col gap-1 items-center justify-center rounded-2xl bg-destructive/10 border-destructive/20 hover:bg-destructive/20 hover:border-destructive/50 group transition-all">
              <ShieldAlert className="w-5 h-5 text-destructive group-hover:scale-110 transition-transform" />
              <span className="text-xs font-headline text-destructive">Emergency ID</span>
            </Button>
          </Link>
        </div>

        {/* Credentials Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-headline font-bold">Verifiable Credentials</h2>
            <Button variant="ghost" size="sm" className="gap-1 rounded-full text-accent hover:bg-accent/10">
              <Plus className="w-4 h-4" />
              <span>Add Document</span>
            </Button>
          </div>
          <div className="grid gap-3">
            {credentials.map((cred, idx) => (
              <CredentialCard key={idx} {...cred} />
            ))}
          </div>
        </section>

        {/* Lock Status Footer */}
        <div className="flex justify-center pt-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsUnlocked(false)}
            className="text-[10px] text-muted-foreground uppercase tracking-widest hover:text-primary gap-1.5"
          >
            <Lock className="w-3 h-3" />
            Lock Wallet Now
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

import { cn } from '@/lib/utils';
