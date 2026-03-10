'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/src/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import { useAppStore } from '../store/useAppStore';
import { UserStatus } from '../../../shared/types';

export default function Navbar() {
  const t = useTranslations('nav');
  const s = useTranslations('status');
  const { user, status } = useAppStore();

  const statusColors = {
    [UserStatus.AVAILABLE]: 'bg-green-500',
    [UserStatus.BUSY]: 'bg-red-500',
    [UserStatus.DND]: 'bg-amber-500',
    [UserStatus.OFFLINE]: 'bg-gray-500',
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold tracking-tighter">
              MEKARI
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                {t('dashboard')}
              </Link>
              <Link href="/leaderboard" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                {t('leaderboard')}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <LanguageSwitcher />
            
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-semibold">{user.name}</span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
                    <span className="text-[10px] uppercase tracking-wider opacity-60 font-bold">
                      {s(status.toLowerCase())}
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 overflow-hidden">
                  {user.avatar && <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />}
                </div>
              </div>
            ) : (
              <Link href="/login" className="text-sm font-bold uppercase tracking-widest bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-6 py-2 rounded-full hover:opacity-90 transition-opacity">
                {t('profile')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
