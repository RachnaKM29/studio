
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Plus, ShieldCheck, Heart, UserPlus, Info, Loader2, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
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

export default function GuardiansPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const guardiansRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return collection(db, 'identities', user.uid, 'trustedContacts');
  }, [db, user?.uid]);

  const { data: guardians, isLoading } = useCollection(guardiansRef);

  const [newGuardian, setNewGuardian] = useState({
    name: '',
    relationship: '',
    type: 'Personal',
    isRecovery: true,
    isEmergency: false,
  });

  const handleAddGuardian = () => {
    if (!guardiansRef || !user?.uid || !newGuardian.name) return;

    const guardianData = {
      ...newGuardian,
      identityId: user.uid,
      avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
      id: '' // Will be set by Firestore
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
                      onValueChange={(val) => setNewGuardian({...newGuardian, type: val})}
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
                    <Label htmlFor="recovery" className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Authorized for Identity Recovery
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="emergency" 
                      checked={newGuardian.isEmergency}
                      onCheckedChange={(val) => setNewGuardian({...newGuardian, isEmergency: !!val})}
                    />
                    <Label htmlFor="emergency" className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Emergency Health Contact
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
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        onClick={() => handleDeleteGuardian(guardian.id)}
                      >
                        <Trash2 className="w-4 h-4" />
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
                    You haven't added any guardians. We recommend having at least 3 for optimal recovery security.
                  </p>
                </div>
                <Button variant="outline" className="rounded-full" onClick={() => setIsDialogOpen(true)}>
                  Add Your First Guardian
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        {guardians && guardians.length > 0 && (
          <div className="pt-2">
            <p className="text-[10px] text-center text-muted-foreground italic">
              * Your guardians are notified that they are part of your recovery network.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
