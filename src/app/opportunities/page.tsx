
"use client";

import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Search, 
  Filter,
  Sparkles,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function OpportunitiesPage() {
  const jobs = [
    {
      id: '1',
      title: 'Community Interpreter (Arabic)',
      employer: 'International Medical Corps',
      location: 'Camp Zone B / Remote',
      type: 'Part-time',
      salary: '$12/hr',
      match: '95%',
      skills: ['Arabic', 'English', 'First Aid']
    },
    {
      id: '2',
      title: 'Data Entry Assistant',
      employer: 'Mercy Corps',
      location: 'Digital Hub A',
      type: 'Gig',
      salary: '$50 per batch',
      match: '82%',
      skills: ['Digital Literacy', 'English']
    },
    {
      id: '3',
      title: 'Logistics Coordinator',
      employer: 'Red Cross',
      location: 'Main Warehouse',
      type: 'Full-time',
      salary: '$1,200/mo',
      match: '65%',
      skills: ['Organization', 'Inventory Management']
    }
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary">
              <Briefcase className="w-5 h-5" />
              <h1 className="text-2xl font-headline font-bold">Work Opportunities</h1>
            </div>
            <p className="text-sm text-muted-foreground">Connecting your verified skills with local and digital work.</p>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search jobs or skills..." className="pl-10 bg-secondary/30 border-none rounded-xl h-12" />
            </div>
            <Button variant="secondary" size="icon" className="h-12 w-12 rounded-xl bg-secondary/30">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* AI Skill Matcher */}
        <Card className="bg-primary/10 border-primary/20 shadow-none">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-primary rounded-xl">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-bold">AI Matching Enabled</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We're comparing your <strong>3 verified skill credentials</strong> with available listings.
              </p>
            </div>
            <Badge className="bg-primary/20 text-primary border-none">ACTIVE</Badge>
          </CardContent>
        </Card>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Top Matches For You</h2>
            <Button variant="link" size="sm" className="text-accent p-0 h-auto">Refine Skills</Button>
          </div>

          <div className="grid gap-4">
            {jobs.map((job) => (
              <Card key={job.id} className="border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-all group cursor-pointer overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{job.title}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{job.employer}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">
                        {job.match} Match
                      </Badge>
                      <p className="text-xs font-headline font-bold text-primary">{job.salary}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-6 text-[10px] text-muted-foreground font-medium">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <UserCheck className="w-3 h-3" />
                      <span>{job.skills.length} skills matched</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex gap-1.5">
                      {job.skills.slice(0, 2).map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-secondary/50 text-[9px] h-5">
                          {skill}
                        </Badge>
                      ))}
                      {job.skills.length > 2 && (
                        <Badge variant="secondary" className="bg-secondary/50 text-[9px] h-5">
                          +{job.skills.length - 2}
                        </Badge>
                      )}
                    </div>
                    <Button size="sm" className="gap-2 rounded-lg group-hover:translate-x-1 transition-transform">
                      Apply Now
                      <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Jobless Support */}
        <Card className="border-dashed border-2 bg-transparent">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="p-3 bg-muted rounded-full">
              <CheckCircle2 className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold">Looking for Training?</h3>
              <p className="text-xs text-muted-foreground max-w-[280px]">
                If you don't find a match, consider taking a free verified skill course to improve your employability score.
              </p>
            </div>
            <Button variant="outline" className="rounded-full">Explore Courses</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
