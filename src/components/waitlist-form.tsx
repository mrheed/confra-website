'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Copy } from '@/copy';

type State = 'idle' | 'sending' | 'joined' | 'failed';

// Signups go to the site's own route; the one-file preview builds with NEXT_PUBLIC_WAITLIST_URL='' and only thanks.
const WAITLIST_URL: string = process.env.NEXT_PUBLIC_WAITLIST_URL ?? '/api/waitlist';

async function join(email: string, lang: string): Promise<boolean> {
  if (WAITLIST_URL === '') {
    return true;
  }
  const response = await fetch(WAITLIST_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, lang }) });
  return response.ok;
}

// The page's one action: an email and a button, then a thank-you in the same place, so the page never jumps.
export function WaitlistForm({ id, t, lang }: { id: string; t: Copy; lang: string }) {
  const [state, setState] = useState<State>('idle');
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    setState('sending');
    try {
      setState((await join(email, lang)) ? 'joined' : 'failed');
    } catch {
      setState('failed');
    }
  };
  if (state === 'joined') {
    return <p className="flex min-h-12 max-w-md items-center text-pretty text-base text-foreground animate-in fade-in">{t.joined}</p>;
  }
  return (
    <form onSubmit={(event) => void onSubmit(event)} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex flex-col gap-1 rounded-3xl bg-white/5 p-1 shadow-[0_0_0_1px_rgb(255_255_255/0.1)] focus-within:shadow-[0_0_0_1px_var(--brand)] sm:flex-row sm:gap-2 sm:rounded-full">
        <label htmlFor={id} className="sr-only">{t.emailLabel}</label>
        <Input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          className="h-11 min-w-0 flex-1 border-0 bg-transparent pl-4 text-base shadow-none focus-visible:ring-0 sm:h-10 dark:bg-transparent"
        />
        <Button type="submit" disabled={state === 'sending'} className="h-11 w-full rounded-full px-5 text-[15px] sm:h-10 sm:w-auto">{t.join}</Button>
      </div>
      {state === 'failed' && <p className="pl-4 text-left text-sm text-destructive">{t.failed}</p>}
    </form>
  );
}
