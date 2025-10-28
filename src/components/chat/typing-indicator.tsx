
import { Bot } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export const TypingIndicator = () => {
  return (
    <div className="flex items-start gap-3 justify-start">
      <Avatar className="w-8 h-8">
        <AvatarFallback className="bg-primary text-primary-foreground">
          <Bot size={18} />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-xl px-4 py-3 bg-muted">
        <div className="flex gap-1.5 items-center justify-center h-[18px]">
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" />
        </div>
      </div>
    </div>
  );
};
