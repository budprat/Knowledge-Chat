
import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, MessageCircle, Loader2, Bot, User } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: number;
}

const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      content: "Hi! I'm your AI content strategist. I can help you with content ideas, growth strategies, and automation advice. What would you like to work on today?",
      isUser: false,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => 
    `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const webhookUrl = 'https://sankhya.app.n8n.cloud/webhook/094fdf6d-4b0b-484a-a80f-2e214a88fa80';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      content: input.trim(),
      isUser: true,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      console.log("Sending message to AI agent:", webhookUrl);
      console.log("Message payload:", { message: userMessage.content, sessionId });

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          sessionId: sessionId,
          context: 'content_strategy'
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("AI agent response:", data);

      let aiResponse = '';
      
      if (Array.isArray(data) && data.length > 0) {
        aiResponse = data[0].output || data[0].response || 'No response received';
      } else if (data.response) {
        aiResponse = data.response;
      } else if (data.output) {
        aiResponse = data.output;
      } else {
        aiResponse = 'Invalid response format received from AI agent';
      }

      const botMessage: Message = {
        id: `bot_${Date.now()}`,
        content: aiResponse,
        isUser: false,
        timestamp: data.timestamp || Date.now(),
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error('Error communicating with AI agent:', error);
      
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        content: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
        isUser: false,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, errorMessage]);
      
      toast({
        title: "Connection Error",
        description: "Failed to reach the AI assistant. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const quickPrompts = [
    "Help me create a content strategy",
    "Generate ideas for LinkedIn posts",
    "How can I automate my content workflow?",
    "What are trending topics in my niche?",
    "Create a week's worth of content ideas"
  ];

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-4 border-b">
        <div className="p-2 rounded-lg bg-indigo-500">
          <MessageCircle className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold">AI Content Strategist</h2>
          <p className="text-sm text-gray-600">Your intelligent content creation assistant</p>
        </div>
        <Badge variant="outline" className="ml-auto text-xs">
          Session: {sessionId.slice(-8)}
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex w-full",
              message.isUser ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3 shadow-sm transition-all duration-200",
                message.isUser
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white ml-4"
                  : "bg-white border border-gray-200 mr-4"
              )}
            >
              <div className="flex items-start gap-2 mb-2">
                {message.isUser ? (
                  <User className="h-4 w-4 mt-0.5 text-purple-100" />
                ) : (
                  <Bot className="h-4 w-4 mt-0.5 text-indigo-500" />
                )}
                <p className="text-sm leading-relaxed whitespace-pre-wrap flex-1">
                  {message.content}
                </p>
              </div>
              <p className={cn(
                "text-xs opacity-70",
                message.isUser ? "text-purple-100" : "text-gray-500"
              )}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm mr-4 flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
              <span className="text-sm text-gray-500">AI is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="p-4 border-t bg-gray-50">
          <p className="text-sm text-gray-600 mb-3">Quick prompts to get started:</p>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleQuickPrompt(prompt)}
                className="text-xs"
              >
                {prompt}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <div className="p-4 border-t bg-white">
        <form onSubmit={sendMessage} className="flex gap-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI content strategist..."
            disabled={isLoading}
            className="flex-1 rounded-full border-gray-300 focus:border-purple-500 focus:ring-purple-500"
            autoFocus
          />
          <Button 
            type="submit" 
            disabled={isLoading || !input.trim()}
            className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 px-6"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AIChat;
