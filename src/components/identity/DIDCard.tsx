
"use client";

import React from 'react';
import Image from 'next/image';
import { Fingerprint, Copy, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export function DIDCard() {
  const profileImg = PlaceHolderImages.find(img => img.id === 'user-profile');
  const did = "did:sovereign:0x71C765...d897";

  return (
    <Card className="w-full bg-gradient-to-br from-primary via-primary/80 to-card overflow-hidden border-none shadow-xl">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4 items-center">
            <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-accent/30 bg-muted">
              <Image 
                src={profileImg?.imageUrl || ''} 
                alt="Profile" 
                fill 
                className="object-cover"
                data-ai-hint="refugee portrait"
              />
            </div>
            <div>
              <h2 className="text-2xl font-headline font-bold text-white tracking-tight">Amira Hassan</h2>
              <div className="flex items-center gap-1.5 mt-1">
                <Badge variant="secondary" className="bg-accent/20 text-accent border-none text-[10px] font-medium uppercase tracking-wider">
                  Verified Refugee
                </Badge>
                <div className="flex items-center gap-1 text-white/60 text-xs">
                  <Fingerprint className="w-3 h-3" />
                  <span>Biometric Locked</span>
                </div>
              </div>
            </div>
          </div>
          <CheckCircle2 className="text-accent w-8 h-8" />
        </div>

        <div className="space-y-4">
          <div className="bg-black/20 rounded-xl p-3 flex items-center justify-between group cursor-pointer hover:bg-black/30 transition-colors">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-white/50 font-bold tracking-widest">Digital Identifier (DID)</span>
              <span className="text-sm font-mono text-white/90 truncate max-w-[200px]">{did}</span>
            </div>
            <Button variant="ghost" size="icon" className="text-white/40 hover:text-white">
              <Copy className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="block text-[10px] uppercase text-white/50 font-bold tracking-widest">Date of Birth</span>
              <span className="text-sm font-medium text-white">12 Oct 1994</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase text-white/50 font-bold tracking-widest">Origin</span>
              <span className="text-sm font-medium text-white">Syria</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-white/60 text-[10px]">
          <span>Issued by Global ID Authority</span>
          <span>Offline Access Enabled</span>
        </div>
      </CardContent>
    </Card>
  );
}
