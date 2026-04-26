
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Plus, ShieldCheck, Heart, UserPlus, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function GuardiansPage() {
  const guardians = [
    {
      name: "UNHCR Protection Unit",
      relationship: "Guardian NGO",
      type: "Institutional",
      isRecovery: true,
      isEmergency: true,
      avatar: "https://picsum.photos/seed/unhcr/100/100"
    },
    {
      name: "Fatima Al-Sayed",
      relationship: "Sister",
      type: "Personal",
      isRecovery: true,
      isEmergency: false,
      avatar: "https://picsum.photos/seed/fatima/100/100"
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary">
              <Users className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Identity Guardians</h1>
            </div>
            <Button size="sm" className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" />
              Add Guardian
            </Button>
          </div>
          <p className="text-muted-foreground text-sm">
            Guardians are trusted individuals or organizations who can help you recover your identity if you lose access to your device.
          </p>
        </header>

        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex gap-3">
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-primary">How Recovery Works</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              If you lose your phone, you'll need <strong>2 out of 3</strong> guardians to approve a recovery request to restore your wallet onto a new device.
            </p>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Active Guardians</h2>
          <div className="grid gap-4">
            {guardians.map((guardian, idx) => (
              <Card key={idx} className="border-border/50 bg-secondary/20 hover:bg-secondary/30 transition-colors">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 rounded-xl border-2 border-primary/20">
                      <AvatarImage src={guardian.avatar} />
                      <AvatarFallback>{guardian.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm">{guardian.name}</p>
                        <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">
                          {guardian.type}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-muted-foreground font-medium">{guardian.relationship}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {guardian.isRecovery && (
                      <div className="p-1.5 bg-emerald-500/10 rounded-lg" title="Recovery Authorized">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      </div>
                    )}
                    {guardian.isEmergency && (
                      <div className="p-1.5 bg-rose-500/10 rounded-lg" title="Emergency Contact">
                        <Heart className="w-4 h-4 text-rose-500" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Card className="border-dashed border-2 bg-transparent">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="p-3 bg-muted rounded-full">
              <UserPlus className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold">Strengthen Your Security</h3>
              <p className="text-xs text-muted-foreground max-w-[280px]">
                We recommend having at least 3 guardians. Add one more trusted friend or NGO worker to reach the optimal security level.
              </p>
            </div>
            <Button variant="outline" className="rounded-full">Invite Guardian</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
