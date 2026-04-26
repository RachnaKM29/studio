
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { CredentialCard } from '@/components/identity/CredentialCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShieldCheck, Plus, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';

export default function CredentialsPage() {
  const ngoLogo1 = PlaceHolderImages.find(img => img.id === 'ngo-unhcr')?.imageUrl || '';
  const ngoLogo2 = PlaceHolderImages.find(img => img.id === 'ngo-redcross')?.imageUrl || '';

  const credentials = [
    {
      type: "Refugee Status Determination",
      issuer: "UNHCR",
      status: "Verified" as const,
      issueDate: "Jan 12, 2024",
      expiryDate: "Jan 12, 2025",
      logoUrl: ngoLogo1,
      category: "Official"
    },
    {
      type: "Health Record & Immunization",
      issuer: "International Red Cross",
      status: "Verified" as const,
      issueDate: "Feb 05, 2024",
      logoUrl: ngoLogo2,
      category: "Health"
    },
    {
      type: "Skill Certificate: Digital Literacy",
      issuer: "Mercy Corps",
      status: "Verified" as const,
      issueDate: "Feb 20, 2024",
      logoUrl: "https://picsum.photos/seed/mercy/100/100",
      category: "Education"
    },
    {
      type: "Employment Authorization",
      issuer: "Ministry of Labour",
      status: "Pending" as const,
      issueDate: "Mar 01, 2024",
      logoUrl: "https://picsum.photos/seed/gov/100/100",
      category: "Official"
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-accent">
              <ShieldCheck className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Verifiable Credentials</h1>
            </div>
            <Button size="sm" className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Document</span>
            </Button>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search credentials..." className="pl-10 bg-secondary/30 border-none rounded-xl" />
            </div>
            <Button variant="secondary" size="icon" className="rounded-xl bg-secondary/30 border-none">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </header>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full justify-start h-auto p-1 bg-secondary/30 rounded-xl mb-6">
            <TabsTrigger value="all" className="flex-1 py-2 rounded-lg">All</TabsTrigger>
            <TabsTrigger value="official" className="flex-1 py-2 rounded-lg text-xs">Identity</TabsTrigger>
            <TabsTrigger value="health" className="flex-1 py-2 rounded-lg text-xs">Health</TabsTrigger>
            <TabsTrigger value="education" className="flex-1 py-2 rounded-lg text-xs">Skills</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4">
            <div className="grid gap-3">
              {credentials.map((cred, idx) => (
                <CredentialCard key={idx} {...cred} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="official" className="space-y-4">
            <div className="grid gap-3">
              {credentials.filter(c => c.category === 'Official').map((cred, idx) => (
                <CredentialCard key={idx} {...cred} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="health" className="space-y-4">
            <div className="grid gap-3">
              {credentials.filter(c => c.category === 'Health').map((cred, idx) => (
                <CredentialCard key={idx} {...cred} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="education" className="space-y-4">
            <div className="grid gap-3">
              {credentials.filter(c => c.category === 'Education').map((cred, idx) => (
                <CredentialCard key={idx} {...cred} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="bg-muted/30 border border-dashed rounded-2xl p-8 flex flex-col items-center text-center space-y-3">
          <div className="p-3 bg-secondary rounded-full">
            <ShieldCheck className="w-6 h-6 text-muted-foreground" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold">Trusted Source? Scan now.</p>
            <p className="text-xs text-muted-foreground max-w-[250px]">
              If an NGO representative provides a verification link, use your camera to instantly add it to your wallet.
            </p>
          </div>
          <Button variant="outline" className="rounded-full px-6">Open Scanner</Button>
        </div>
      </div>
    </AppShell>
  );
}
