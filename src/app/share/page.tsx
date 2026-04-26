
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { QrCode, ShieldCheck, Clock, Share2, Info, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SharePage() {
  const [fields, setFields] = useState({
    name: true,
    photo: true,
    did: false,
    refugeeStatus: true,
    birthdate: false,
    origin: true,
  });

  const [isGenerated, setIsGenerated] = useState(false);

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-accent">
            <QrCode className="w-5 h-5" />
            <h1 className="text-2xl font-headline font-bold">Secure Share</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Control exactly what you share. These QR codes are one-time use and expire after 5 minutes.
          </p>
        </header>

        {!isGenerated ? (
          <div className="space-y-6">
            <Card className="border-none bg-secondary/30 overflow-hidden">
              <CardHeader className="bg-primary/10 border-b border-primary/10">
                <CardTitle className="text-sm font-headline flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  Selective Disclosure
                </CardTitle>
                <CardDescription className="text-xs">
                  Toggle fields to include in your temporary identity snapshot.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border/30">
                  {Object.entries(fields).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                      <Label htmlFor={`field-${key}`} className="capitalize flex flex-col gap-1">
                        <span className="text-sm font-medium">{key.replace(/([A-Z])/g, ' $1')}</span>
                        {key === 'did' && (
                          <span className="text-[10px] text-muted-foreground font-normal">Your unique blockchain identifier</span>
                        )}
                      </Label>
                      <Switch 
                        id={`field-${key}`}
                        checked={value}
                        onCheckedChange={(checked) => setFields(prev => ({ ...prev, [key]: checked }))}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-xs text-accent-foreground leading-relaxed">
                Using <strong>Zero-Knowledge Proofs</strong>, if you hide your birthdate but keep "Refugee Status", verifiers can still confirm you are an adult without seeing your age.
              </p>
            </div>

            <Button 
              className="w-full h-14 rounded-2xl text-lg font-headline shadow-lg"
              onClick={() => setIsGenerated(true)}
            >
              Generate One-Time QR
            </Button>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white p-8 border-none flex flex-col items-center">
              <div className="relative p-4 border-4 border-black rounded-3xl mb-6">
                <div className="w-48 h-48 bg-black/5 rounded-2xl flex items-center justify-center">
                  <QrCode className="w-32 h-32 text-black" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-black font-headline font-bold text-lg">Scan to Verify</h3>
                <div className="flex items-center justify-center gap-1.5 text-black/60 text-xs font-medium bg-black/5 px-3 py-1.5 rounded-full">
                  <Clock className="w-3 h-3" />
                  <span>Expires in 04:59</span>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2 h-12" onClick={() => setIsGenerated(false)}>
                Back to Settings
              </Button>
              <Button className="gap-2 h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                <Share2 className="w-4 h-4" />
                Share Link
              </Button>
            </div>

            <Card className="border-dashed border-2">
              <CardContent className="p-4 flex gap-3 items-center">
                <div className="p-2 bg-muted rounded-full">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-xs">
                  <p className="font-bold">Privacy active</p>
                  <p className="text-muted-foreground">Sharing name, status, and origin only.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
