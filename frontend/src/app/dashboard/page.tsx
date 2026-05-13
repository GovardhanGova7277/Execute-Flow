'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/auth-store';
import { api } from '@/lib/api';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Film,
  Heart,
  Scale,
  GraduationCap,
  LogOut,
} from 'lucide-react';

const domains = [
  { icon: BarChart3, title: 'Finance', desc: 'Stock analysis, portfolios, mutual funds', color: 'bg-emerald-50 text-emerald-600' },
  { icon: Briefcase, title: 'Career', desc: 'Job matching, resume tailoring, interview prep', color: 'bg-blue-50 text-blue-600' },
  { icon: Film, title: 'Media', desc: 'Video creation, YouTube publishing', color: 'bg-purple-50 text-purple-600' },
  { icon: Heart, title: 'Health', desc: 'Symptom checks, diet planning', color: 'bg-rose-50 text-rose-600' },
  { icon: Scale, title: 'Legal', desc: 'Contract review, document analysis', color: 'bg-amber-50 text-amber-600' },
  { icon: GraduationCap, title: 'Education', desc: 'Course building, quiz creation', color: 'bg-teal-50 text-teal-600' },
];

export default function DashboardPage() {
  const { user, token, logout, setAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // If no token, go to login
    if (!token) {
      router.push('/auth/login');
      return;
    }

    // Verify token is still valid
    api.getMe(token).catch(() => {
      logout();
      router.push('/auth/login');
    });
  }, [token]);

  if (!user) return null;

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
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Hello, {user.name}
            </span>
            <button
              onClick={() => {
                logout();
                router.push('/');
              }}
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold mb-2">Your Workflows</h1>
        <p className="text-muted-foreground mb-8">
          Choose a domain to explore available workflows.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((d) => (
            <div
              key={d.title}
              className="border rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-lg ${d.color} flex items-center justify-center mb-4`}>
                <d.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg mb-1">{d.title}</h3>
              <p className="text-sm text-muted-foreground">{d.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-sm text-muted-foreground text-center">
          Execute Flow v0.1 — Open Source
        </div>
      </footer>
    </div>
  );
}