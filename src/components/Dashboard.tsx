
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Lightbulb, TrendingUp, Zap, MessageSquare, BarChart3 } from "lucide-react";

interface DashboardProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

const Dashboard = ({ onNavigate, currentSection }: DashboardProps) => {
  const features = [
    {
      id: 'calendar',
      title: 'Content Calendar',
      description: 'Plan and schedule your weekly content strategy',
      icon: Calendar,
      color: 'bg-blue-500',
      status: 'active'
    },
    {
      id: 'hooks',
      title: 'Hook Generator',
      description: 'Create compelling openers for your content',
      icon: Lightbulb,
      color: 'bg-yellow-500',
      status: 'active'
    },
    {
      id: 'trends',
      title: 'Trend Research',
      description: 'Discover trending topics in your niche',
      icon: TrendingUp,
      color: 'bg-green-500',
      status: 'coming-soon'
    },
    {
      id: 'automation',
      title: 'Content Automation',
      description: 'Automate your content distribution',
      icon: Zap,
      color: 'bg-purple-500',
      status: 'coming-soon'
    },
    {
      id: 'chat',
      title: 'AI Assistant',
      description: 'Chat with your AI content strategist',
      icon: MessageSquare,
      color: 'bg-indigo-500',
      status: 'active'
    },
    {
      id: 'analytics',
      title: 'Performance Analytics',
      description: 'Track and optimize your content performance',
      icon: BarChart3,
      color: 'bg-red-500',
      status: 'coming-soon'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          AI Solopreneur Content Hub
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Your intelligent assistant for content creation, strategy, and automation. 
          Transform your ideas into engaging content that grows your audience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <Card 
            key={feature.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              currentSection === feature.id ? 'ring-2 ring-purple-500' : ''
            } ${feature.status === 'coming-soon' ? 'opacity-60' : ''}`}
            onClick={() => feature.status === 'active' && onNavigate(feature.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${feature.color}`}>
                  <feature.icon className="h-5 w-5 text-white" />
                </div>
                {feature.status === 'coming-soon' && (
                  <Badge variant="outline" className="text-xs">
                    Coming Soon
                  </Badge>
                )}
              </div>
              <CardTitle className="text-lg">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {currentSection === 'dashboard' && (
        <div className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => onNavigate('hooks')} className="gap-2">
              <Lightbulb className="h-4 w-4" />
              Generate Hook
            </Button>
            <Button variant="outline" onClick={() => onNavigate('calendar')} className="gap-2">
              <Calendar className="h-4 w-4" />
              Plan Content
            </Button>
            <Button variant="outline" onClick={() => onNavigate('chat')} className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Ask AI Assistant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
