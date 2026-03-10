'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/src/navigation';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onSelectChange(nextLocale: string) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale as any });
    });
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => onSelectChange('en')}
        disabled={isPending || locale === 'en'}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          locale === 'en'
            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
            : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => onSelectChange('am')}
        disabled={isPending || locale === 'am'}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
          locale === 'am'
            ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
            : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
        }`}
      >
        አማ
      </button>
    </div>
  );
}
