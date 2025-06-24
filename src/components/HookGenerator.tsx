
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Copy, RefreshCw, Loader2, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Hook {
  id: string;
  text: string;
  type: string;
  platform: string;
}

const HookGenerator = () => {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('LinkedIn');
  const [hookType, setHookType] = useState('question');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHooks, setGeneratedHooks] = useState<Hook[]>([]);

  const hookTypes = [
    { value: 'question', label: 'Question Hook', example: 'Ever wondered why...?' },
    { value: 'statistic', label: 'Statistic Hook', example: '87% of people...' },
    { value: 'story', label: 'Story Hook', example: 'I used to think...' },
    { value: 'contrarian', label: 'Contrarian Hook', example: 'Everyone says X, but...' },
    { value: 'list', label: 'List Hook', example: '5 things that...' },
    { value: 'mistake', label: 'Mistake Hook', example: 'The biggest mistake...' }
  ];

  const generateHooks = async () => {
    if (!topic.trim()) {
      toast({
        title: "Topic Required",
        description: "Please enter a topic to generate hooks for",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    // Simulate API call - replace with actual webhook call
    setTimeout(() => {
      const mockHooks: Hook[] = [
        {
          id: '1',
          text: `What if I told you that ${topic} could change your business in just 30 days?`,
          type: hookType,
          platform: platform
        },
        {
          id: '2',
          text: `The #1 mistake people make with ${topic} (and how to avoid it)`,
          type: hookType,
          platform: platform
        },
        {
          id: '3',
          text: `I spent $10k learning about ${topic} so you don't have to. Here's what worked:`,
          type: hookType,
          platform: platform
        },
        {
          id: '4',
          text: `${topic} seems complicated, but it's actually quite simple when you know this...`,
          type: hookType,
          platform: platform
        },
        {
          id: '5',
          text: `Everyone talks about ${topic}, but nobody mentions this crucial detail:`,
          type: hookType,
          platform: platform
        }
      ];

      setGeneratedHooks(mockHooks);
      setIsGenerating(false);
      
      toast({
        title: "Hooks Generated!",
        description: `Generated ${mockHooks.length} hooks for ${topic}`,
      });
    }, 2000);
  };

  const copyHook = (hookText: string) => {
    navigator.clipboard.writeText(hookText);
    toast({
      title: "Copied!",
      description: "Hook copied to clipboard",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-yellow-500">
          <Lightbulb className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Hook Generator</h2>
          <p className="text-gray-600">Create compelling hooks that grab attention</p>
        </div>
      </div>

      {/* Generator Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Generate Hooks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Topic</label>
              <Input
                placeholder="e.g., AI tools, productivity, personal branding"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Platform</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Twitter">Twitter</option>
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Hook Type</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={hookType}
                onChange={(e) => setHookType(e.target.value)}
              >
                {hookTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button onClick={generateHooks} disabled={isGenerating} className="gap-2">
              {isGenerating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Hooks'}
            </Button>
            
            {generatedHooks.length > 0 && (
              <Button variant="outline" onClick={generateHooks} disabled={isGenerating} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Regenerate
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Hook Types Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Hook Types Reference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {hookTypes.map((type) => (
              <div key={type.value} className="p-3 border rounded-lg">
                <div className="font-medium text-sm mb-1">{type.label}</div>
                <div className="text-xs text-gray-600">{type.example}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generated Hooks */}
      {generatedHooks.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Generated Hooks</h3>
          <div className="grid gap-4">
            {generatedHooks.map((hook) => (
              <Card key={hook.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm mb-2">{hook.text}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {hook.platform}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {hookTypes.find(t => t.value === hook.type)?.label}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyHook(hook.text)}
                      className="gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      Copy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HookGenerator;
