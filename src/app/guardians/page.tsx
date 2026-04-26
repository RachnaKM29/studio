
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Plus, ShieldCheck, Heart, UserPlus, Info, Loader2, Trash2, Sparkles, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from '@/hooks/use-toast';
import { suggestRecoveryStrategy, type RecoveryStrategyOutput } from '@/ai/flows/recovery-strategy-flow';

export default function GuardiansPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [strategy, setStrategy] = useState<RecoveryStrategyOutput | null>(null);
  const [isStrategyLoading, setIsStrategyLoading] = useState(false);
  
  const guardiansRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return collection(db, 'identities', user.uid, 'trustedContacts');
  }, [db, user?.uid]);

  const { data: guardians, isLoading } = useCollection(guardiansRef);

  // Simulated Incoming Requests (As if the user is a guardian for someone else)
  const incomingRequests = [
    { id: 'req1', requesterName: 'Omar Khalil', time: '2h ago', status: 'Pending' }
  ];

  const [newGuardian, setNewGuardian] = useState({
    name: '',
    relationship: '',
    type: 'Personal',
    isRecovery: true,
    isEmergency: false,
  });

  useEffect(() => {
    if (guardians && guardians.length >= 0) {
      const getStrategy = async () => {
        setIsStrategyLoading(true);
        try {
          const res = await suggestRecoveryStrategy({
            guardianCount: guardians.length,
            guardianTypes: guardians.map(g => g.type),
            hasInstitutionalGuardian: guardians.some(g => g.type === 'Institutional')
          });
          setStrategy(res);
        } catch (e) {
          console.error(e);
        } finally {
          setIsStrategyLoading(false);
        }
      };
      getStrategy();
    }
  }, [guardians]);

  const handleAddGuardian = () => {
    if (!guardiansRef || !user?.uid || !newGuardian.name) return;

    const guardianData = {
      ...newGuardian,
      identityId: user.uid,
      avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
    };

    addDocumentNonBlocking(guardiansRef, guardianData);
    setIsDialogOpen(false);
    setNewGuardian({
      name: '',
      relationship: '',
      type: 'Personal',
      isRecovery: true,
      isEmergency: false,
    });
    
    toast({
      title: "Guardian Added",
      description: `${newGuardian.name} has been added to your trusted circle.`,
    });
  };

  const handleDeleteGuardian = (guardianId: string) => {
    if (!db || !user?.uid) return;
    const docRef = doc(db, 'identities', user.uid, 'trustedContacts', guardianId);
    deleteDocumentNonBlocking(docRef);
    toast({
      title: "Guardian Removed",
      description: "The guardian has been removed from your list.",
    });
  };

  const handleApproveRequest = (id: string) => {
    toast({
      title: "Recovery Approved",
      description: "You have cryptographically signed the recovery request.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary">
              <Users className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Identity Guardians</h1>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2 rounded-xl">
                  <Plus className="w-4 h-4" />
                  Add Guardian
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] rounded-2xl bg-card border-none">
                <DialogHeader>
                  <DialogTitle>Add New Guardian</DialogTitle>
                  <DialogDescription>
                    Invite a trusted friend or organization to help protect your identity.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      value={newGuardian.name}
                      onChange={(e) => setNewGuardian({...newGuardian, name: e.target.value})}
                      placeholder="e.g. Fatima Al-Sayed" 
                      className="bg-secondary/30 border-none h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="relationship">Relationship</Label>
                    <Input 
                      id="relationship" 
                      value={newGuardian.relationship}
                      onChange={(e) => setNewGuardian({...newGuardian, relationship: e.target.value})}
                      placeholder="e.g. Sister, NGO Worker" 
                      className="bg-secondary/30 border-none h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select 
                      value={newGuardian.type} 
                      onValueChange={(val) => setNewGuardian({...newGuardian, type: val as any})}
                    >
                      <SelectTrigger className="bg-secondary/30 border-none h-12 rounded-xl">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Personal">Personal (Family/Friend)</SelectItem>
                        <SelectItem value="Institutional">Institutional (NGO/Gov)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2 pt-2">
                    <Checkbox 
                      id="recovery" 
                      checked={newGuardian.isRecovery}
                      onCheckedChange={(val) => setNewGuardian({...newGuardian, isRecovery: !!val})}
                    />
                    <Label htmlFor="recovery" className="text-xs font-medium leading-none">
                      Authorized for Identity Recovery
                    </Label>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddGuardian} className="w-full rounded-xl h-12 font-headline">
                    Confirm Guardian
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <p className="text-muted-foreground text-sm">
            Manage who can help you recover your ID if you lose your phone.
          </p>
        </header>

        {/* AI Readiness Section */}
        <Card className="bg-primary/10 border-primary/20 shadow-none overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-sm font-headline font-bold">Recovery Readiness Insight</h2>
            </div>
            
            {isStrategyLoading ? (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="w-3 h-3 animate-spin" /> Analyzing your network...
              </div>
            ) : strategy ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Safety Score</p>
                    <p className="text-2xl font-headline font-bold text-primary">{strategy.readinessScore}%</p>
                  </div>
                  <Badge variant="outline" className={strategy.readinessScore > 70 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"}>
                    {strategy.readinessScore > 70 ? "SECURE" : "VULNERABLE"}
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed font-medium">
                  {strategy.recommendation}
                </p>
                <div className="flex items-center gap-2 p-3 bg-card/50 rounded-xl border border-border/50">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">Step: {strategy.suggestedAction}</span>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>

        {/* Incoming Requests Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Clock className="w-3 h-3" /> Incoming Recovery Requests
          </h2>
          {incomingRequests.map(req => (
            <Card key={req.id} className="border-accent/20 bg-accent/5">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/20 rounded-full">
                    <UserPlus className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{req.requesterName}</p>
                    <p className="text-[10px] text-muted-foreground">Requested {req.time}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="rounded-lg h-8 text-[10px] gap-1.5" onClick={() => handleApproveRequest(req.id)}>
                  <ShieldCheck className="w-3 h-3" /> Approve
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Active Guardians List */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Your Recovery Network</h2>
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="w-8 h-8 animate-spin text-primary/40" />
            </div>
          ) : guardians && guardians.length > 0 ? (
            <div className="grid gap-4">
              {guardians.map((guardian) => (
                <Card key={guardian.id} className="border-border/50 bg-secondary/20 hover:bg-secondary/30 transition-colors group">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10 rounded-xl">
                        <AvatarImage src={guardian.avatar} />
                        <AvatarFallback>{guardian.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm">{guardian.name}</p>
                          <Badge variant="outline" className="text-[9px] h-4 px-1">
                            {guardian.type}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-muted-foreground">{guardian.relationship}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {guardian.isRecovery && (
                        <div className="p-1.5 bg-emerald-500/10 rounded-lg">
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        </div>
                      )}
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleDeleteGuardian(guardian.id)}
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed border-2 bg-transparent">
              <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-3 bg-muted rounded-full">
                  <UserPlus className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold">No Guardians Yet</h3>
                  <p className="text-xs text-muted-foreground max-w-[280px]">
                    You haven't added any guardians. We recommend at least 3 for optimal safety.
                  </p>
                </div>
                <Button variant="outline" className="rounded-full" onClick={() => setIsDialogOpen(true)}>
                  Add First Guardian
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        <div className="bg-muted/30 p-4 rounded-2xl flex gap-3">
          <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            Identity recovery requires consensus. If you lose your phone, your chosen guardians must approve your request to unlock your wallet on a new device.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
