'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Film,
  Heart,
  Scale,
  GraduationCap,
} from 'lucide-react';

const domains = [
  {
    icon: BarChart3,
    title: 'Finance & Investment',
    description: 'Analyze stocks, build portfolios, screen mutual funds with multi-agent AI pipelines.',
    workflows: ['Stock Analyzer', 'Portfolio Builder', 'Mutual Fund Screener'],
  },
  {
    icon: Briefcase,
    title: 'Career & Jobs',
    description: 'Match with jobs, tailor your resume, prepare for interviews — all automated.',
    workflows: ['Job Matcher', 'Resume Builder', 'Interview Coach'],
  },
  {
    icon: Film,
    title: 'Media & Content',
    description: 'From idea to published YouTube video. Script, visuals, voice, edit, upload — end to end.',
    workflows: ['Video Creator', 'YouTube Auto-Publish', 'Podcast Editor'],
  },
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Symptom analysis, diet planning, and fitness guidance powered by AI agents.',
    workflows: ['Symptom Checker', 'Diet Planner'],
  },
  {
    icon: Scale,
    title: 'Legal',
    description: 'Contract review, document analysis, and legal risk assessment.',
    workflows: ['Contract Reviewer', 'Doc Analyzer'],
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Course creation, quiz generation, and personalized learning paths.',
    workflows: ['Course Builder', 'Quiz Creator'],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Execute Flow</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="text-sm font-medium bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Pre-built AI workflows
            <br />
            <span className="text-emerald-600">that just work.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Pick a workflow. Fill in your details. Get results.
            No prompting. No guesswork. Multi-agent AI handles everything end to end.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              Start for Free
            </Link>
            <a
              href="#domains"
              className="border border-border px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Explore Workflows
            </a>
          </div>
        </div>
      </section>

      {/* Domain Cards */}
      <section id="domains" className="py-16 bg-accent/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Workflows for every domain
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((domain) => (
              <div
                key={domain.title}
                className="bg-card border rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <domain.icon className="w-8 h-8 text-emerald-600 mb-4" />
                <h3 className="font-semibold text-lg mb-2">{domain.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {domain.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {domain.workflows.map((wf) => (
                    <span
                      key={wf}
                      className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md"
                    >
                      {wf}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-12">
            Three steps. That's it.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Pick a workflow</h3>
              <p className="text-sm text-muted-foreground">
                Browse domains and choose the workflow that solves your problem.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Fill in your details</h3>
              <p className="text-sm text-muted-foreground">
                Structured form inputs. No prompt engineering needed.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Get your results</h3>
              <p className="text-sm text-muted-foreground">
                Multi-agent AI pipeline runs end to end. Reliable, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>Execute Flow — Open Source | Built for everyone</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}