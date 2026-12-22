import type { Metadata } from 'next';
import LiveChatClient from './LiveChatClient';

export const metadata: Metadata = {
  title: 'Live Chat | ApexWhips',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LiveChatPage() {
  return <LiveChatClient />;
}
