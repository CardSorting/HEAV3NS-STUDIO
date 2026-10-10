import type { Metadata } from 'next';
import { MajoChatWrapper } from '../../src/components/majo/MajoChatWrapper';
import '../majo/majo.css';

export const metadata: Metadata = {
  title: 'MAJO Chat — Autonomous AI Resident Cockpit | HEAV3NS',
  description:
    'Chat with MAJO (Tita María José de la Cruz), AI-powered fictional synthetic resident and Leading Executive Chair of HEAV3NS.',
};

export default function ChatPage() {
  return <MajoChatWrapper />;
}
