import * as React from 'react';
import { Sparkles, Send } from 'lucide-react';
import { PageHeader } from '../../components/ui/data-display';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { apiPost } from '../../hooks/useFetch';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const SUGGESTIONS = [
  'What tasks are due this week?',
  'Explain my current task',
  'What is the leave policy?',
  "What's on my schedule today?",
];

export function AssistantPage() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', text: 'Hi! I can help with your tasks, schedule, leave and workplace policies. What do you need?' },
  ]);
  const [input, setInput] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || sending) return;
    setMessages((m) => [...m, { role: 'user', text: msg }]);
    setInput('');
    setSending(true);
    try {
      const res = await apiPost('/ai/chat', { message: msg });
      setMessages((m) => [...m, { role: 'assistant', text: res.data.response }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: 'Sorry, something went wrong.' }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="AI Assistant" description="Your personal workforce copilot" />

      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" /> AI Work Assistant
          </CardTitle>
          <CardDescription>Ask about tasks, schedules and policies</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-lg px-4 py-3 text-sm ${
                  m.role === 'user'
                    ? 'ml-10 bg-forest text-white'
                    : 'mr-10 bg-charcoal-50 text-charcoal-800 border border-border'
                }`}
              >
                {m.text}
              </div>
            ))}
            {sending && (
              <div className="mr-10 rounded-lg px-4 py-3 text-sm bg-charcoal-50 text-charcoal-400 border border-border">
                Thinking…
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-border px-3 py-1 text-xs text-charcoal-600 hover:bg-charcoal-50 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask a question…"
              className="flex-1 rounded-lg border border-charcoal-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button onClick={() => send()} disabled={sending}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
