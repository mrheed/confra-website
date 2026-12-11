'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Copy } from '@/copy';

type State = 'idle' | 'sending' | 'joined' | 'failed';

// Where signups go is set at build time (NEXT_PUBLIC_WAITLIST_URL); without one, as in a preview, a signup only shows its thanks.
const WAITLIST_URL: string | undefined = process.env.NEXT_PUBLIC_WAITLIST_URL;

async function join(email: string, lang: string): Promise<boolean> {
  if (WAITLIST_URL === undefined || WAITLIST_URL === '') {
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
    return <p className="flex h-12 items-center text-base text-foreground animate-in fade-in">{t.joined}</p>;
  }
  return (
    <form onSubmit={(event) => void onSubmit(event)} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex gap-2 rounded-full bg-white/5 p-1 shadow-[0_0_0_1px_rgb(255_255_255/0.1)] focus-within:shadow-[0_0_0_1px_var(--brand)]">
        <label htmlFor={id} className="sr-only">{t.emailLabel}</label>
        <Input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          className="h-10 min-w-0 flex-1 border-0 bg-transparent pl-4 text-base shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
        <Button type="submit" disabled={state === 'sending'} className="h-10 rounded-full px-5 text-[15px]">{t.join}</Button>
      </div>
      {state === 'failed' && <p className="pl-4 text-left text-sm text-destructive">{t.failed}</p>}
    </form>
  );
}
