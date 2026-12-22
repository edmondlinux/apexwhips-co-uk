'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';

declare global {
  interface Window {
    jivo_api?: { open: () => void };
    jivo_onLoadCallback?: () => void;
  }
}

export default function LiveChatClient() {
  useEffect(() => {
    let opened = false;
    const tryOpen = () => {
      if (opened || !window.jivo_api) return;
      window.jivo_api.open();
      opened = true;
    };

    tryOpen();
    window.jivo_onLoadCallback = tryOpen;
    const interval = setInterval(tryOpen, 300);
    const timeout = setTimeout(() => clearInterval(interval), 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="min-h-screen bg-ink-900 flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-10 group">
          <div className="bg-ink-800 p-2 rounded-xl group-hover:bg-brand-500 transition-colors duration-300">
            <ArrowLeft className="h-5 w-5 text-ink-400 group-hover:text-ink-50" />
          </div>
          <span className="text-sm font-black text-ink-400 uppercase tracking-widest">
            Back to ApexWhips
          </span>
        </Link>

        <div className="bg-brand-500 w-16 h-16 rounded-md flex items-center justify-center mx-auto mb-8 shadow-xl">
          <MessageCircle className="h-8 w-8 text-ink-50" />
        </div>

        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-4">
          Order via Live Chat
        </h1>
        <p className="text-ink-400 font-medium leading-relaxed">
          All orders are placed directly through live chat. Use the chat window in the
          corner of this page to message our dispatch team &mdash; tell us what you&apos;d
          like to order and your delivery address, and we&apos;ll confirm your order and
          ETA right there in the chat.
        </p>
        <p className="text-ink-400 font-bold uppercase tracking-widest text-[10px] mt-8">
          Don&apos;t see the chat window? Give it a few seconds to load, or refresh this page.
        </p>
      </div>
    </div>
  );
}
