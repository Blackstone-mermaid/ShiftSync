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

export function AIInsightsPage() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', text: 'Hello. I can help you analyze workforce capacity, deadlines, skills and scheduling. What would you like to know?' },
  ]);
  const [input, setInput] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setSending(true);
    try {
      const res = await apiPost('/ai/chat', { message: text });
      setMessages((m) => [...m, { role: 'assistant', text: res.data.response }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: 'Sorry, I could not process that request.' }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader title="AI Insights" description="Workforce intelligence assistant" />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-ai" /> Workforce Assistant
          </CardTitle>
          <CardDescription>Ask about capacity, deadlines, skills and scheduling</CardDescription>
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
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about workforce capacity, risks, skills…"
              className="flex-1 rounded-lg border border-charcoal-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button onClick={send} disabled={sending}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
