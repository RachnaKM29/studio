
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LifeBuoy, 
  Search, 
  Users, 
  ShieldCheck, 
  Loader2, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft,
  Smartphone,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

type Step = 'identify' | 'select' | 'approve' | 'verify' | 'success';

export default function RecoveryFlowPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('identify');
  const [did, setDid] = useState('');
  const [progress, setProgress] = useState(20);

  const nextStep = (s: Step, p: number) => {
    setStep(s);
    setProgress(p);
  };

  const renderIdentify = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-headline font-bold">Identify Your Wallet</h2>
        <p className="text-sm text-muted-foreground">Enter your DID or linked email to begin recovery.</p>
      </div>
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="did:sovereign:..." 
            className="pl-10 h-12 bg-secondary/30 border-none rounded-xl"
            value={did}
            onChange={(e) => setDid(e.target.value)}
          />
        </div>
        <Button className="w-full h-12 rounded-xl" onClick={() => nextStep('select', 40)}>
          Find Identity
        </Button>
      </div>
    </div>
  );

  const renderSelect = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-headline font-bold">Select Guardians</h2>
        <p className="text-sm text-muted-foreground">Choose 2 guardians to verify this request.</p>
      </div>
      <div className="grid gap-3">
        {[
          { name: 'UNHCR Protection', role: 'Institutional', id: '1', avatar: 'https://picsum.photos/seed/unhcr/100/100' },
          { name: 'Fatima Al-Sayed', role: 'Personal', id: '2', avatar: 'https://picsum.photos/seed/fatima/100/100' },
          { name: 'Red Cross Admin', role: 'Institutional', id: '3', avatar: 'https://picsum.photos/seed/redcross/100/100' }
        ].map(g => (
          <Card key={g.id} className="border-border/50 bg-secondary/20 hover:bg-secondary/40 cursor-pointer transition-all border-l-4 border-l-primary">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 rounded-lg">
                  <AvatarImage src={g.avatar} />
                  <AvatarFallback>{g.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-bold">{g.name}</p>
                  <p className="text-[10px] text-muted-foreground">{g.role}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Button className="w-full h-12 rounded-xl" onClick={() => nextStep('approve', 60)}>
        Send Requests
      </Button>
    </div>
  );

  const renderApprove = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="text-center space-y-4">
        <div className="relative inline-flex">
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
          <div className="relative p-4 bg-primary/10 rounded-full">
            <Users className="w-10 h-10 text-primary" />
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-headline font-bold">Waiting for Approval</h2>
          <p className="text-sm text-muted-foreground">We've notified your guardians. They need to approve this request via their own devices.</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-xl">
          <span className="text-sm">UNHCR Protection Unit</span>
          <Badge className="bg-emerald-500/20 text-emerald-400 border-none">APPROVED</Badge>
        </div>
        <div className="flex items-center justify-between p-3 bg-secondary/20 rounded-xl">
          <span className="text-sm">Fatima Al-Sayed</span>
          <div className="flex items-center gap-2">
            <Loader2 className="w-3 h-3 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground italic">Awaiting...</span>
          </div>
        </div>
      </div>

      <Button variant="outline" className="w-full h-12 rounded-xl" onClick={() => nextStep('verify', 80)}>
        Simulate Second Approval
      </Button>
    </div>
  );

  const renderVerify = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="text-center space-y-2">
        <h2 className="text-xl font-headline font-bold">Final Verification</h2>
        <p className="text-sm text-muted-foreground">Encryption keys retrieved. Confirm your biometric signature to complete restoration.</p>
      </div>
      <Card className="border-none bg-primary/10 p-6 flex flex-col items-center">
        <Lock className="w-12 h-12 text-primary mb-4" />
        <Button className="w-full h-12 rounded-xl shadow-lg" onClick={() => nextStep('success', 100)}>
          Sign & Restore
        </Button>
      </Card>
    </div>
  );

  const renderSuccess = () => (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <div className="text-center space-y-4">
        <div className="p-4 bg-emerald-500/20 rounded-full inline-flex">
          <CheckCircle2 className="w-16 h-16 text-emerald-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-headline font-bold">Identity Restored</h2>
          <p className="text-sm text-muted-foreground px-6">
            Your SovereignID has been successfully migrated to this device. All credentials and trust scores are intact.
          </p>
        </div>
      </div>
      <Button className="w-full h-14 rounded-2xl text-lg font-headline" onClick={() => router.push('/')}>
        Go to Wallet
      </Button>
      <div className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">
        New DID: Sovereign:0x4d...f91
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col p-4">
      <header className="flex items-center justify-between h-16">
        <Button variant="ghost" size="icon" onClick={() => step === 'identify' ? router.push('/login') : nextStep('identify', 20)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <LifeBuoy className="w-5 h-5 text-primary" />
          <span className="font-headline font-bold">ID Recovery</span>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </header>

      <main className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full py-8">
        <div className="mb-8 space-y-2">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {step === 'identify' && renderIdentify()}
        {step === 'select' && renderSelect()}
        {step === 'approve' && renderApprove()}
        {step === 'verify' && renderVerify()}
        {step === 'success' && renderSuccess()}
      </main>

      <footer className="py-6 text-center">
        <div className="flex justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="w-4 h-4" />
          <span>Multi-Sig Recovery Protected</span>
        </div>
      </footer>
    </div>
  );
}
