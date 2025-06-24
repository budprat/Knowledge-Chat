
import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, MessageCircle, Loader2, Settings } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: number;
}

interface WebhookResponse {
  response?: string;
  output?: string;
  timestamp?: number;
}

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => 
    `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  );
  const [webhookUrl, setWebhookUrl] = useState('https://sankhya.app.n8n.cloud/webhook/094fdf6d-4b0b-484a-a80f-2e214a88fa80');
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    if (!webhookUrl.trim()) {
      toast({
        title: "Webhook URL Required",
        description: "Please configure your n8n webhook URL in settings",
        variant: "destructive",
      });
      setShowSettings(true);
      return;
    }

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
      console.log("Sending message to n8n AI agent:", webhookUrl);
      console.log("Message payload:", { message: userMessage.content, sessionId });

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          sessionId: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("AI agent response:", data);

      // Handle different response formats from n8n
      let aiResponse = '';
      
      if (Array.isArray(data) && data.length > 0) {
        // Handle array format: [{ output: "response" }]
        aiResponse = data[0].output || data[0].response || 'No response received';
      } else if (data.response) {
        // Handle direct response format: { response: "response" }
        aiResponse = data.response;
      } else if (data.output) {
        // Handle output format: { output: "response" }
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
      
      toast({
        title: "AI Response Received",
        description: "Your knowledge assistant has responded",
      });

    } catch (error) {
      console.error('Error communicating with AI agent:', error);
      
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        content: "Sorry, I'm having trouble connecting to the AI knowledge assistant. Please check your webhook URL and try again.",
        isUser: false,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, errorMessage]);
      
      toast({
        title: "Connection Error",
        description: "Failed to reach the AI knowledge assistant. Please check your configuration.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    setMessages([]);
    toast({
      title: "Chat cleared",
      description: "All messages have been removed",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto max-w-4xl h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AI Knowledge Assistant</h1>
              <p className="text-sm text-gray-500">Powered by n8n AI agent</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              Session: {sessionId.slice(-8)}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSettings(!showSettings)}
              className="p-2"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <Card className="m-4 mb-0">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">n8n AI Agent Configuration</h3>
                <Button variant="outline" size="sm" onClick={clearChat}>
                  Clear Chat
                </Button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">n8n Webhook URL</label>
                <Input
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder="https://your-n8n-instance.com/webhook/ai-knowledge-assistant"
                  className="font-mono text-sm"
                />
                <p className="text-xs text-gray-500">
                  Your n8n AI agent webhook should accept: {`{ message: string, sessionId: string }`}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Messages Container */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Welcome to AI Knowledge Assistant
                </h3>
                <p className="text-gray-500 mb-4">
                  Ask your AI knowledge assistant anything
                </p>
                {!webhookUrl && (
                  <Button 
                    variant="outline" 
                    onClick={() => setShowSettings(true)}
                    className="gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    Configure n8n Webhook
                  </Button>
                )}
              </div>
            )}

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
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                  <p className={cn(
                    "text-xs mt-2 opacity-70",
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
        </div>

        {/* Input Form */}
        <div className="p-4 border-t bg-white/80 backdrop-blur-sm">
          <form onSubmit={sendMessage} className="flex gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your AI knowledge assistant..."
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
    </div>
  );
};

export default Index;
