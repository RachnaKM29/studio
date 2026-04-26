
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { 
  ReceiptText, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  TrendingUp, 
  Filter,
  DollarSign,
  ShoppingCart,
  Home,
  Bus,
  Activity,
  MoreHorizontal,
  CreditCard
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ExpensesPage() {
  const [isAdding, setIsAdding] = useState(false);

  const mockExpenses = [
    { id: '1', category: 'Food', amount: 15.50, description: 'Local Market', date: '2024-03-24', type: 'expense' },
    { id: '2', category: 'Aid Cash', amount: 200.00, description: 'UNHCR Monthly Aid', date: '2024-03-20', type: 'income' },
    { id: '3', category: 'Transport', amount: 4.20, description: 'Bus to City Center', date: '2024-03-18', type: 'expense' },
    { id: '4', category: 'Health', amount: 35.00, description: 'Pharmacy', date: '2024-03-15', type: 'expense' },
    { id: '5', category: 'Communication', amount: 10.00, description: 'Phone Data Refill', date: '2024-03-10', type: 'expense' },
  ];

  const getIcon = (category: string) => {
    switch (category) {
      case 'Food': return <ShoppingCart className="w-4 h-4" />;
      case 'Shelter': return <Home className="w-4 h-4" />;
      case 'Transport': return <Bus className="w-4 h-4" />;
      case 'Health': return <Activity className="w-4 h-4" />;
      case 'Aid Cash': return <DollarSign className="w-4 h-4" />;
      default: return <ReceiptText className="w-4 h-4" />;
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary">
              <ReceiptText className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Expense Ledger</h1>
            </div>
            <p className="text-sm text-muted-foreground">Manage your finances and track aid distributions.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/payments">
              <Button variant="outline" size="sm" className="gap-2 rounded-xl border-primary/20 hover:bg-primary/5">
                <CreditCard className="w-4 h-4" />
                Methods
              </Button>
            </Link>
            <Button onClick={() => setIsAdding(!isAdding)} size="sm" className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" />
              Add Entry
            </Button>
          </div>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-emerald-500/5 border-emerald-500/20">
            <CardContent className="p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block">Total Balance</span>
              <p className="text-2xl font-headline font-bold text-emerald-400">$245.30</p>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 space-y-1">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest block">Monthly Spending</span>
              <p className="text-2xl font-headline font-bold">$64.70</p>
            </CardContent>
          </Card>
        </div>

        {isAdding && (
          <Card className="animate-in fade-in slide-in-from-top-4">
            <CardHeader>
              <CardTitle className="text-lg">New Ledger Entry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount</Label>
                  <Input type="number" placeholder="0.00" className="bg-secondary/30 border-none h-12" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="e.g. Food" className="bg-secondary/30 border-none h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input placeholder="What was this for?" className="bg-secondary/30 border-none h-12" />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button onClick={() => setIsAdding(false)}>Save Entry</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="all" className="w-full">
          <div className="flex items-center justify-between mb-4">
            <TabsList className="bg-secondary/30">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="expenses">Expenses</TabsTrigger>
              <TabsTrigger value="aid">Aid</TabsTrigger>
            </TabsList>
            <Button variant="ghost" size="icon" className="rounded-xl">
              <Filter className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          <TabsContent value="all" className="space-y-3">
            {mockExpenses.map((item) => (
              <Card key={item.id} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors cursor-pointer group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-3 rounded-xl",
                      item.type === 'income' ? "bg-emerald-500/10 text-emerald-500" : "bg-primary/10 text-primary"
                    )}>
                      {getIcon(item.category)}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{item.description}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-muted-foreground">{item.category}</span>
                        <span className="text-[10px] text-muted-foreground">•</span>
                        <span className="text-[10px] text-muted-foreground">{item.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "font-headline font-bold",
                      item.type === 'income' ? "text-emerald-500" : "text-foreground"
                    )}>
                      {item.type === 'income' ? '+' : '-'}${item.amount.toFixed(2)}
                    </p>
                    <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                      <MoreHorizontal className="w-3 h-3 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        <div className="bg-accent/5 border border-dashed border-accent/20 rounded-2xl p-6 flex flex-col items-center text-center space-y-3">
          <TrendingUp className="w-8 h-8 text-accent/50" />
          <div>
            <p className="text-sm font-bold">Financial Health: Good</p>
            <p className="text-xs text-muted-foreground max-w-[280px]">
              You've stayed within your budget for Food and Transport this month.
            </p>
          </div>
          <Button variant="outline" size="sm" className="rounded-full">Export Ledger (CSV)</Button>
        </div>
      </div>
    </AppShell>
  );
}
