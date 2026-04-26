
"use client";

import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { TrendingUp, Sparkles, CheckCircle, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { explainTrustScore, type ExplainTrustScoreOutput } from '@/ai/flows/explain-trust-score-flow';
import { suggestTrustScoreImprovement, type SuggestTrustScoreImprovementOutput } from '@/ai/flows/suggest-trust-score-improvement-flow';

export default function TrustScorePage() {
  const [loading, setLoading] = useState(true);
  const [explanation, setExplanation] = useState<ExplainTrustScoreOutput | null>(null);
  const [suggestions, setSuggestions] = useState<SuggestTrustScoreImprovementOutput | null>(null);

  const mockScoreData = {
    currentTrustScore: 78,
    credentials: [
      { type: "Refugee ID", issuer: "UNHCR", status: "Verified", contributionToScore: 40 },
      { type: "Medical Record", issuer: "Red Cross", status: "Verified", contributionToScore: 25 },
      { type: "Local Residence Proof", issuer: "Municipality", status: "Pending", contributionToScore: 10 },
      { type: "Skill Certificate", issuer: "Coursera/NGO", status: "Verified", contributionToScore: 15 }
    ],
    activities: [
      { type: "Digital Literacy", description: "Completed basic course", date: "2024-02-01", contributionToScore: 5 },
      { type: "Community Engagement", description: "Volunteer at camp kitchen", date: "2024-03-10", contributionToScore: 3 }
    ]
  };

  const mockImprovementInput = {
    userId: "0x71C765...d897",
    currentTrustScore: 78,
    verifiedCredentials: ["Refugee ID", "Medical Record", "Skill Certificate"],
    pendingCredentials: ["Local Residence Proof"],
    unverifiedCredentials: ["High School Diploma", "Birth Certificate"],
    recentActivity: ["Digital Literacy", "Community Kitchen Volunteer"]
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [explRes, sugRes] = await Promise.all([
          explainTrustScore(mockScoreData),
          suggestTrustScoreImprovement(mockImprovementInput)
        ]);
        setExplanation(explRes);
        setSuggestions(sugRes);
      } catch (error) {
        console.error("Error fetching trust score data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-accent">
            <TrendingUp className="w-5 h-5" />
            <h1 className="text-2xl font-headline font-bold">Dynamic Trust Score</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Your trust score helps NGOs and governments verify your identity faster.
          </p>
        </header>

        {/* Score Card */}
        <Card className="bg-gradient-to-br from-card to-secondary/30 border-none shadow-lg">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/5"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={364.4}
                  strokeDashoffset={364.4 * (1 - mockScoreData.currentTrustScore / 100)}
                  strokeLinecap="round"
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-headline font-bold">{mockScoreData.currentTrustScore}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Trust Index</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <h3 className="font-headline font-bold text-lg">Identity Confidence: High</h3>
              <p className="text-xs text-muted-foreground px-4">
                Your score is stronger than 82% of users in your region.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* AI Explanation Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-headline font-bold">AI Insight</h2>
          </div>

          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
            </div>
          ) : (
            <div className="space-y-4">
              <Card className="border-accent/20 bg-accent/5">
                <CardContent className="p-5">
                  <p className="text-sm leading-relaxed italic text-foreground/90">
                    "{explanation?.explanation}"
                  </p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Contributing Factors</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {explanation?.factorsBreakdown.map((factor, i) => (
                      <div key={i} className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground">{factor.name}</span>
                        <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-400">
                          {factor.impact}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {suggestions?.suggestions.map((sug, i) => (
                      <div key={i} className="flex gap-2 text-xs items-start">
                        <div className="bg-primary/20 p-1 rounded-full mt-0.5">
                          <RefreshCw className="w-2.5 h-2.5 text-primary" />
                        </div>
                        <span>{sug}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </section>

        {/* History / Breakdown */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Recent Verification Activity</h2>
          <div className="space-y-2">
            {mockScoreData.credentials.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border bg-card/50">
                <div className="flex items-center gap-3">
                  {c.status === 'Verified' ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-amber-500" />
                  )}
                  <span className="text-sm font-medium">{c.type}</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">+{c.contributionToScore} pts</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
