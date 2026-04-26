
"use client";

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  Smartphone, 
  Wallet, 
  Plus, 
  ShieldCheck, 
  CheckCircle2, 
  MoreVertical,
  Trash2,
  Loader2,
  Lock
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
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

export default function PaymentsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const methodsRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return collection(db, 'identities', user.uid, 'paymentMethods');
  }, [db, user?.uid]);

  const { data: methods, isLoading } = useCollection(methodsRef);

  const [newMethod, setNewMethod] = useState({
    type: 'Mobile Money',
    provider: '',
    label: '',
    lastFour: '',
  });

  const handleAddMethod = () => {
    if (!methodsRef || !user?.uid || !newMethod.provider || !newMethod.label) return;

    const methodData = {
      ...newMethod,
      identityId: user.uid,
      isDefault: methods?.length === 0, // First one is default
      createdAt: serverTimestamp(),
    };

    addDocumentNonBlocking(methodsRef, methodData);
    setIsDialogOpen(false);
    setNewMethod({ type: 'Mobile Money', provider: '', label: '', lastFour: '' });
    
    toast({
      title: "Payment Method Added",
      description: `${newMethod.label} is now linked to your SovereignID.`,
    });
  };

  const handleDeleteMethod = (methodId: string) => {
    if (!db || !user?.uid) return;
    const docRef = doc(db, 'identities', user.uid, 'paymentMethods', methodId);
    deleteDocumentNonBlocking(docRef);
    toast({
      title: "Method Removed",
      description: "The payment method has been unlinked.",
    });
  };

  const setAsDefault = (methodId: string) => {
    if (!methods || !db || !user?.uid) return;
    methods.forEach(m => {
      const mRef = doc(db, 'identities', user.uid!, 'paymentMethods', m.id);
      updateDocumentNonBlocking(mRef, { isDefault: m.id === methodId });
    });
    toast({
      title: "Default Updated",
      description: "Your primary payment method has been changed.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary">
              <CreditCard className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Payment Methods</h1>
            </div>
            <p className="text-sm text-muted-foreground">Manage your secure digital payment instruments.</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2 rounded-xl">
                <Plus className="w-4 h-4" />
                Add Method
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-2xl bg-card border-none">
              <DialogHeader>
                <DialogTitle>Add Payment Method</DialogTitle>
                <DialogDescription>
                  Link a mobile money account, voucher, or card to your wallet.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select 
                    value={newMethod.type} 
                    onValueChange={(val) => setNewMethod({...newMethod, type: val})}
                  >
                    <SelectTrigger className="bg-secondary/30 border-none h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mobile Money">Mobile Money</SelectItem>
                      <SelectItem value="Aid Voucher">Aid Voucher</SelectItem>
                      <SelectItem value="Card">Credit/Debit Card</SelectItem>
                      <SelectItem value="Crypto Wallet">Crypto Wallet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Provider</Label>
                  <Input 
                    value={newMethod.provider}
                    onChange={(e) => setNewMethod({...newMethod, provider: e.target.value})}
                    placeholder="e.g. MTN, Vodafone, Visa" 
                    className="bg-secondary/30 border-none h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Label / Name</Label>
                  <Input 
                    value={newMethod.label}
                    onChange={(e) => setNewMethod({...newMethod, label: e.target.value})}
                    placeholder="e.g. Primary Savings, Food Voucher" 
                    className="bg-secondary/30 border-none h-12 rounded-xl"
                  />
                </div>
                {newMethod.type === 'Card' && (
                  <div className="space-y-2">
                    <Label>Last 4 Digits</Label>
                    <Input 
                      maxLength={4}
                      value={newMethod.lastFour}
                      onChange={(e) => setNewMethod({...newMethod, lastFour: e.target.value})}
                      placeholder="1234" 
                      className="bg-secondary/30 border-none h-12 rounded-xl"
                    />
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button onClick={handleAddMethod} className="w-full rounded-xl h-12 font-headline">
                  Securely Link Method
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </header>

        <div className="bg-accent/5 border border-accent/20 rounded-2xl p-4 flex gap-3">
          <Lock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-accent">Privacy-Preserving Payments</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your payment details are encrypted. When paying via QR, only the minimum required metadata is shared with the merchant.
            </p>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Stored Instruments</h2>
          
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="w-8 h-8 animate-spin text-primary/40" />
            </div>
          ) : methods && methods.length > 0 ? (
            <div className="grid gap-4">
              {methods.map((method) => (
                <Card key={method.id} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-all group overflow-hidden">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        {method.type === 'Card' ? <CreditCard className="w-6 h-6" /> : 
                         method.type === 'Mobile Money' ? <Smartphone className="w-6 h-6" /> : 
                         <Wallet className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm">{method.label}</p>
                          {method.isDefault && (
                            <Badge className="bg-primary/20 text-primary border-none text-[8px] px-1.5 h-4">DEFAULT</Badge>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground font-medium">
                          {method.provider} {method.lastFour ? `•••• ${method.lastFour}` : ''}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {!method.isDefault && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => setAsDefault(method.id)}
                        >
                          Make Default
                        </Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => handleDeleteMethod(method.id)}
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
                  <CreditCard className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold">No Payment Methods</h3>
                  <p className="text-xs text-muted-foreground max-w-[280px]">
                    Link a payment instrument to enable seamless digital transactions and aid collection.
                  </p>
                </div>
                <Button variant="outline" className="rounded-full" onClick={() => setIsDialogOpen(true)}>
                  Add Your First Method
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        <div className="pt-4 border-t border-border/50">
          <div className="bg-emerald-500/5 rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-bold">Verified Aid Recipient</p>
                <p className="text-[10px] text-muted-foreground">Your wallet is eligible for direct cash transfers.</p>
              </div>
            </div>
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
