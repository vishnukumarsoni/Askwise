
'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Bot, PlusCircle, SendHorizonal, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { askQuestion } from '@/app/actions';
import { TypingIndicator } from './typing-indicator';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
}

const initialMessages: Message[] = [
  {
    id: crypto.randomUUID(),
    role: 'bot',
    content: "Hello! I am AskWise. I'm here to provide detailed and relevant answers to your questions. What's on your mind?",
  },
];

export default function ChatInterface() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleNewConversation = () => {
    setMessages(initialMessages);
    setInput('');
    setIsLoading(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmedInput,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await askQuestion(trimmedInput);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else {
      const botMessage: Message = {
        id: crypto.randomUUID(),
        role: 'bot',
        content: result.answer!,
      };
      setMessages(prev => [...prev, botMessage]);
    }

    setIsLoading(false);
  };

  return (
    <Card className="w-full max-w-3xl h-[90vh] flex flex-col shadow-2xl rounded-xl">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-full">
            <Bot className="text-primary" size={24} />
          </div>
          <CardTitle className="font-headline text-2xl text-foreground">AskWise</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={handleNewConversation} aria-label="New Conversation">
          <PlusCircle className="text-muted-foreground" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {messages.map(m => (
              <div key={m.id} className={cn('flex items-start gap-3 text-sm', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                {m.role === 'bot' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot size={18} />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'rounded-xl px-4 py-2 max-w-[85%]',
                    m.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-foreground rounded-bl-none'
                  )}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
                {m.role === 'user' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <User size={18} />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
          <Textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                (e.target as HTMLTextAreaElement).form?.requestSubmit();
              }
            }}
            placeholder="Ask anything..."
            className="flex-1 resize-none min-h-[40px] max-h-40 text-base"
            rows={1}
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()} aria-label="Send message">
            <SendHorizonal />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
