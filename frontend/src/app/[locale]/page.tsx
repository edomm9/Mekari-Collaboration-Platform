import {useTranslations} from 'next-intl';
import {Link} from '@/src/navigation';

export default function HomePage() {
  const t = useTranslations('common');
  const f = useTranslations('features');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-zinc-950">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          {t('login')}
        </p>
      </div>

      <div className="relative flex place-items-center">
        <h1 className="text-6xl font-bold tracking-tighter text-zinc-900 dark:text-white">
          MEKARI
        </h1>
      </div>

      <div className="mt-12 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left gap-4">
        <Link
          href="/dashboard"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            {f('expertMatch')}{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            {t('search')}
          </p>
        </Link>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold`}>
            {f('aiHelp')}{' '}
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            {t('loading')}
          </p>
        </div>
      </div>
    </main>
  );
}
