'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Search, Plus, Zap, Users, Trophy } from 'lucide-react';

export default function Dashboard() {
  const t = useTranslations('common');
  const f = useTranslations('features');
  const g = useTranslations('gamification');
  const [query, setQuery] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-black tracking-tighter uppercase mb-2 italic">
          {t('dashboard')}
        </h1>
        <p className="text-zinc-500 font-medium">
          Welcome back to MEKARI. Ready to solve some technical challenges?
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Post Query & Search */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-zinc-900 dark:bg-white flex items-center justify-center">
                <Plus className="text-white dark:text-zinc-900 w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">{f('postQuery')}</h2>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title of your technical issue..."
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all"
              />
              <textarea
                placeholder="Describe the problem in detail. Include code snippets if possible..."
                rows={4}
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all"
              />
              <button className="w-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 fill-current" />
                {f('expertMatch')}
              </button>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Search className="w-5 h-5" />
                {t('search')}
              </h2>
            </div>
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search')}
                className="w-full bg-zinc-100 dark:bg-zinc-900 border-none rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all"
              />
            </div>
          </section>
        </div>

        {/* Sidebar: Gamification & Stats */}
        <div className="space-y-8">
          <section className="bg-zinc-900 text-white rounded-3xl p-8 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-6">{g('reputation')}</h3>
              <div className="flex items-end gap-2 mb-8">
                <span className="text-6xl font-black italic tracking-tighter">1,240</span>
                <span className="text-xl font-bold mb-2">XP</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-2xl p-4">
                  <span className="text-[10px] uppercase font-bold opacity-60 block mb-1">{g('points')}</span>
                  <span className="text-xl font-bold">450</span>
                </div>
                <div className="bg-white/10 rounded-2xl p-4">
                  <span className="text-[10px] uppercase font-bold opacity-60 block mb-1">{g('badges')}</span>
                  <span className="text-xl font-bold">12</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10">
              <Trophy className="w-48 h-48" />
            </div>
          </section>

          <section className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8">
            <h3 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-6 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Online Experts
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-green-500" />
                  <div>
                    <p className="text-sm font-bold">Expert Name {i}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">React • Node.js • AWS</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
