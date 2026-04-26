
"use client";

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Calendar, Info, ChevronRight, Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CredentialProps {
  type: string;
  issuer: string;
  status: 'Verified' | 'Pending' | 'Expired';
  issueDate: string;
  expiryDate?: string;
  logoUrl: string;
}

export function CredentialCard({ type, issuer, status, issueDate, expiryDate, logoUrl }: CredentialProps) {
  const statusColors = {
    Verified: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Expired: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return (
    <Card className="group hover:bg-muted/50 transition-all duration-200 cursor-pointer overflow-hidden border-border/50">
      <CardContent className="p-4 flex gap-4">
        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/5 flex-shrink-0 flex items-center justify-center p-2">
          <Image 
            src={logoUrl} 
            alt={issuer} 
            fill 
            className="object-contain p-2"
            data-ai-hint="ngo logo"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-headline font-bold text-foreground truncate">{type}</h3>
            <Badge variant="outline" className={cn("text-[10px] py-0 px-1.5 h-5", statusColors[status])}>
              {status}
            </Badge>
          </div>
          
          <p className="text-xs text-muted-foreground mb-3 truncate">{issuer}</p>
          
          <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-medium">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>Issued: {issueDate}</span>
            </div>
            {expiryDate && (
              <div className="flex items-center gap-1">
                <Info className="w-3 h-3" />
                <span>Expires: {expiryDate}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </CardContent>
      <div className="h-1 w-full bg-border/50 group-hover:bg-primary/30 transition-colors" />
    </Card>
  );
}
