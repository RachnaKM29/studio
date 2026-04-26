
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';
import { updateDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Fingerprint, 
  ShieldCheck, 
  Edit3, 
  Check, 
  X,
  Camera,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const profileImg = PlaceHolderImages.find(img => img.id === 'user-profile')?.imageUrl || '';

  // Memoize the document reference
  const identityRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'identities', user.uid);
  }, [db, user?.uid]);

  const { data: identity, isLoading } = useDoc(identityRef);

  // Form state
  const [formData, setFormData] = useState({
    givenName: '',
    familyName: '',
    nationality: '',
    dateOfBirth: '',
  });

  useEffect(() => {
    if (identity) {
      setFormData({
        givenName: identity.givenName || '',
        familyName: identity.familyName || '',
        nationality: identity.nationality || '',
        dateOfBirth: identity.dateOfBirth || '',
      });
    }
  }, [identity]);

  const handleSave = () => {
    if (!identityRef) return;

    const updatedData = {
      ...formData,
      id: user?.uid,
      updatedAt: serverTimestamp(),
    };

    if (identity) {
      updateDocumentNonBlocking(identityRef, updatedData);
    } else {
      // If it doesn't exist, we create it (Self-sovereign initialization)
      setDocumentNonBlocking(identityRef, {
        ...updatedData,
        did: `did:sovereign:${user?.uid?.substring(0, 8)}`,
        publicKey: "0x" + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        createdAt: serverTimestamp(),
      }, { merge: true });
    }

    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your identity details have been secured locally and synchronized.",
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <User className="w-5 h-5" />
            <h1 className="text-2xl font-headline font-bold">My Identity Profile</h1>
          </div>
          <Button 
            variant={isEditing ? "ghost" : "outline"} 
            size="sm" 
            onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
            className="rounded-xl gap-2"
          >
            {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Sidebar / Photo */}
          <Card className="md:col-span-1 border-none bg-secondary/20 overflow-hidden">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <Avatar className="w-32 h-32 rounded-3xl border-4 border-primary/20">
                  <AvatarImage src={profileImg} />
                  <AvatarFallback className="text-2xl font-headline">
                    {formData.givenName?.[0]}{formData.familyName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 p-2 bg-primary rounded-xl shadow-lg cursor-pointer hover:bg-primary/90 transition-colors">
                  <Camera className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
              
              <div className="space-y-1">
                <h2 className="text-xl font-headline font-bold">
                  {formData.givenName} {formData.familyName}
                </h2>
                <p className="text-xs text-muted-foreground font-mono">
                  {identity?.did || "Initializing DID..."}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-none">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                  <Globe className="w-3 h-3 mr-1" />
                  Global ID
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Details Section */}
          <Card className="md:col-span-2 border-none bg-secondary/10">
            <CardHeader>
              <CardTitle className="text-lg">Identity Credentials</CardTitle>
              <CardDescription>Details linked to your cryptographically signed identity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Given Name</Label>
                  {isEditing ? (
                    <Input 
                      value={formData.givenName}
                      onChange={(e) => setFormData({...formData, givenName: e.target.value})}
                      className="bg-secondary/30 border-none rounded-xl"
                    />
                  ) : (
                    <p className="text-sm font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-primary/50" />
                      {formData.givenName || "—"}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Family Name</Label>
                  {isEditing ? (
                    <Input 
                      value={formData.familyName}
                      onChange={(e) => setFormData({...formData, familyName: e.target.value})}
                      className="bg-secondary/30 border-none rounded-xl"
                    />
                  ) : (
                    <p className="text-sm font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-primary/50" />
                      {formData.familyName || "—"}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Nationality</Label>
                  {isEditing ? (
                    <Input 
                      value={formData.nationality}
                      onChange={(e) => setFormData({...formData, nationality: e.target.value})}
                      className="bg-secondary/30 border-none rounded-xl"
                    />
                  ) : (
                    <p className="text-sm font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary/50" />
                      {formData.nationality || "—"}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Date of Birth</Label>
                  {isEditing ? (
                    <Input 
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      className="bg-secondary/30 border-none rounded-xl"
                    />
                  ) : (
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary/50" />
                      {formData.dateOfBirth || "—"}
                    </p>
                  )}
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Linked Email (Private)</Label>
                  <p className="text-sm font-medium flex items-center gap-2 bg-secondary/20 p-3 rounded-xl">
                    <Mail className="w-4 h-4 text-primary/50" />
                    {user?.email || "No email linked"}
                  </p>
                </div>
              </div>

              {isEditing && (
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl">Cancel</Button>
                  <Button onClick={handleSave} className="rounded-xl gap-2 shadow-lg shadow-primary/20">
                    <Check className="w-4 h-4" />
                    Save Changes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Security / Biometrics */}
        <Card className="border-none bg-secondary/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Fingerprint className="w-5 h-5 text-accent" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-2xl border border-border/50">
              <div className="space-y-1">
                <p className="text-sm font-bold">Biometric Authentication</p>
                <p className="text-[10px] text-muted-foreground">Require fingerprint or face scan to open wallet.</p>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-none">ACTIVE</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-2xl border border-border/50">
              <div className="space-y-1">
                <p className="text-sm font-bold">Encrypted Backup</p>
                <p className="text-[10px] text-muted-foreground">Last cloud backup: Today, 10:42 AM</p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl text-[10px]">Sync Now</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
