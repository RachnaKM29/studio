
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock, UserCircle, Loader2, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn, initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';
import Link from 'next/link';

export default function LoginPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    initiateEmailSignIn(auth, email, password);
    // Note: Success/Error is handled by the provider's auth state change and global error emitter
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const handleEmailSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    initiateEmailSignUp(auth, email, password);
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const handleGuestSignIn = () => {
    setIsSubmitting(true);
    initiateAnonymousSignIn(auth);
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-primary rounded-2xl mb-4 shadow-xl shadow-primary/20">
            <ShieldCheck className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-headline font-bold tracking-tight">SovereignID</h1>
          <p className="text-muted-foreground">Your identity, your control. Secure and private.</p>
        </div>

        <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-xl">
          <CardHeader>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 rounded-xl bg-muted/50">
                <TabsTrigger value="login" className="rounded-lg">Login</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg">Create ID</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleEmailSignIn} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="name@example.com" 
                        className="pl-10 bg-secondary/30 border-none rounded-xl h-12"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        id="password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 bg-secondary/30 border-none rounded-xl h-12"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-xl text-lg font-headline" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleEmailSignUp} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        id="signup-email" 
                        type="email" 
                        placeholder="name@example.com" 
                        className="pl-10 bg-secondary/30 border-none rounded-xl h-12"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        id="signup-password" 
                        type="password" 
                        placeholder="••••••••" 
                        className="pl-10 bg-secondary/30 border-none rounded-xl h-12"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-xl text-lg font-headline" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Identity"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>
          
          <div className="px-6 pb-6">
            <div className="relative flex items-center gap-4 my-4">
              <div className="flex-1 h-px bg-border/50" />
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">or</span>
              <div className="flex-1 h-px bg-border/50" />
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-xl gap-2 border-border/50 hover:bg-secondary/30"
                onClick={handleGuestSignIn}
                disabled={isSubmitting}
              >
                <UserCircle className="w-5 h-5" />
                Continue as Guest
              </Button>

              <Link href="/recovery-flow">
                <Button 
                  variant="ghost" 
                  className="w-full h-12 rounded-xl gap-2 text-accent hover:bg-accent/10"
                >
                  <LifeBuoy className="w-5 h-5" />
                  Lost Phone? Recover ID
                </Button>
              </Link>
            </div>
          </div>

          <CardFooter className="flex flex-col gap-2 pt-0">
            <p className="text-[10px] text-center text-muted-foreground px-4">
              By continuing, you agree to secure your cryptographic keys locally.
              SovereignID never stores your private data on central servers.
            </p>
          </CardFooter>
        </Card>

        <div className="flex justify-center gap-8 text-xs text-muted-foreground font-medium">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3" /> Encrypted</span>
          <span className="flex items-center gap-1.5"><Lock className="w-3 h-3" /> Offline First</span>
          <span className="flex items-center gap-1.5"><UserCircle className="w-3 h-3" /> Self-Sovereign</span>
        </div>
      </div>
    </div>
  );
}
