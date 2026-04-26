
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Wallet, 
  ShieldCheck, 
  QrCode, 
  AlertTriangle, 
  TrendingUp, 
  Globe, 
  LogOut,
  Menu,
  X,
  Users,
  ReceiptText,
  Briefcase,
  UserCircle,
  User,
  CreditCard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useBiometric } from '@/context/biometric-context';
import { BiometricLock } from '@/components/identity/BiometricLock';

const navigation = [
  { name: 'Wallet', href: '/', icon: Wallet },
  { name: 'Credentials', href: '/credentials', icon: ShieldCheck },
  { name: 'Ledger', href: '/expenses', icon: ReceiptText },
  { name: 'Payments', href: '/payments', icon: CreditCard },
  { name: 'Work', href: '/opportunities', icon: Briefcase },
  { name: 'Trust', href: '/trust', icon: TrendingUp },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { isUnlocked, unlock } = useBiometric();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Biometric Lock Page Overlay */}
      {!isUnlocked && <BiometricLock onUnlock={unlock} isUnlocked={isUnlocked} />}

      <div className={cn("flex-1 flex flex-col transition-all duration-500", !isUnlocked && "blur-xl pointer-events-none")}>
        {/* Header */}
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-headline font-bold tracking-tight text-foreground">SovereignID</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent",
                    pathname === item.href ? "text-accent" : "text-muted-foreground"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/emergency" className="hidden sm:block">
                <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  Emergency
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Globe className="w-4 h-4" />
                    <span>{lang}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setLang('EN')}>English</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLang('AR')}>العربية (Arabic)</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLang('FA')}>فارسی (Farsi)</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <UserCircle className="w-6 h-6 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl">
                  <DropdownMenuItem className="cursor-pointer" onClick={() => router.push('/profile')}>
                    <User className="w-4 h-4 mr-2" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={() => router.push('/guardians')}>
                    <Users className="w-4 h-4 mr-2" /> Guardians
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer" onClick={() => router.push('/payments')}>
                    <CreditCard className="w-4 h-4 mr-2" /> Payments
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </header>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-30 bg-background md:hidden pt-20">
            <nav className="flex flex-col items-center space-y-6 p-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex flex-col items-center gap-2 text-xl font-headline font-medium transition-colors",
                    pathname === item.href ? "text-accent" : "text-foreground"
                  )}
                >
                  <item.icon className="w-8 h-8" />
                  {item.name}
                </Link>
              ))}
              <Link href="/emergency" onClick={() => setIsMobileMenuOpen(false)}>
                 <Button variant="destructive" className="w-full gap-2">
                   <AlertTriangle className="w-5 h-5" />
                   Emergency ID
                 </Button>
              </Link>
              <Button variant="ghost" className="gap-2 text-lg font-headline text-destructive" onClick={handleSignOut}>
                <LogOut className="w-6 h-6" />
                Sign Out
              </Button>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 sm:px-6">
          {children}
        </main>

        {/* Bottom Nav (Mobile Only) */}
        <nav className="md:hidden sticky bottom-0 z-40 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center justify-around h-16 px-2">
          {navigation.slice(0, 5).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 min-w-[60px] transition-colors",
                pathname === item.href ? "text-accent" : "text-muted-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[9px] font-medium">{item.name}</span>
            </Link>
          ))}
          <Link
              href="/profile"
              className={cn(
                "flex flex-col items-center justify-center gap-1 min-w-[60px] transition-colors",
                pathname === "/profile" ? "text-accent" : "text-muted-foreground"
              )}
            >
              <UserCircle className="w-5 h-5" />
              <span className="text-[9px] font-medium">Profile</span>
            </Link>
        </nav>
      </div>
    </div>
  );
}
