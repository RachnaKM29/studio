
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, MapPin, Heart, Users, ShieldAlert, Wifi, Bluetooth, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function EmergencyPage() {
  const { toast } = useToast();
  const [sosActive, setSosActive] = useState(false);

  const handleSos = () => {
    setSosActive(true);
    toast({
      title: "SOS BROADCAST STARTED",
      description: "Sharing location and Identity snapshot with UNHCR and Red Cross.",
      variant: "destructive"
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="w-5 h-5" />
            <h1 className="text-2xl font-headline font-bold">Emergency Hub</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Critical information available even when your phone is locked or offline.
          </p>
        </header>

        {/* SOS Button */}
        <div className="relative">
          {sosActive && (
            <div className="absolute inset-0 bg-destructive/20 rounded-full animate-ping pointer-events-none" />
          )}
          <Button 
            variant="destructive" 
            className={`w-full h-32 rounded-3xl flex flex-col gap-2 items-center justify-center text-xl font-headline shadow-2xl transition-all ${sosActive ? 'bg-destructive/80' : 'bg-destructive'}`}
            onClick={handleSos}
            disabled={sosActive}
          >
            <Zap className={`w-10 h-10 ${sosActive ? 'animate-pulse' : ''}`} />
            {sosActive ? "BROADCASTING..." : "ACTIVATE SOS"}
          </Button>
        </div>

        {/* Emergency Info Card */}
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader className="pb-2 border-b border-destructive/10">
            <CardTitle className="text-sm font-headline flex items-center gap-2 text-destructive">
              <Heart className="w-4 h-4" />
              Critical Medical Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block mb-1">Blood Type</span>
                <span className="text-2xl font-headline font-bold text-destructive">O+ Negative</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block mb-1">Allergies</span>
                <span className="text-sm font-medium">Penicillin, Latex</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block mb-1">Chronic Conditions</span>
              <p className="text-sm">Asthma (Inhaler in left pocket)</p>
            </div>
          </CardContent>
        </Card>

        {/* Contacts */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Users className="w-4 h-4" />
            Trusted NGO Contacts
          </h2>
          <div className="grid gap-3">
            <div className="p-4 rounded-xl border bg-card/50 flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">UNHCR Protection Unit</p>
                <p className="text-[10px] text-muted-foreground">Primary Guardian Organization</p>
              </div>
              <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary">AUTHORIZED</Badge>
            </div>
            <div className="p-4 rounded-xl border bg-card/50 flex items-center justify-between">
              <div>
                <p className="font-bold text-sm">Red Cross Medical Hub</p>
                <p className="text-[10px] text-muted-foreground">Emergency Health Responder</p>
              </div>
              <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary">AUTHORIZED</Badge>
            </div>
          </div>
        </section>

        {/* Panic Wipe (Footer Action) */}
        <div className="pt-6">
          <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive group gap-2">
            <AlertTriangle className="w-3 h-3 group-hover:animate-bounce" />
            Panic Wipe: Instantly clear all sensitive wallet data
          </Button>
        </div>

        {/* Connectivity Status */}
        <div className="flex justify-around py-4 border-t border-border/50">
          <div className="flex flex-col items-center gap-1">
            <Wifi className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-medium">GPS Ready</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bluetooth className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-medium">Peer Share Active</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-medium">Offline Maps</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
