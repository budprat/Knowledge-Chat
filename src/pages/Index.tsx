
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";
import Dashboard from '../components/Dashboard';
import ContentCalendar from '../components/ContentCalendar';
import HookGenerator from '../components/HookGenerator';
import AIChat from '../components/AIChat';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('dashboard');

  const renderSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentSection} currentSection={currentSection} />;
      case 'calendar':
        return <ContentCalendar />;
      case 'hooks':
        return <HookGenerator />;
      case 'chat':
        return <AIChat />;
      default:
        return <Dashboard onNavigate={setCurrentSection} currentSection={currentSection} />;
    }
  };

  const getSectionTitle = () => {
    switch (currentSection) {
      case 'calendar': return 'Content Calendar';
      case 'hooks': return 'Hook Generator';
      case 'chat': return 'AI Assistant';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              {currentSection !== 'dashboard' && (
                <Button
                  variant="ghost"
                  onClick={() => setCurrentSection('dashboard')}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              )}
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-purple-600" />
                <span className="font-semibold text-gray-900">{getSectionTitle()}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {currentSection !== 'dashboard' && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentSection('dashboard')}
                  size="sm"
                >
                  Dashboard
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className={currentSection === 'chat' ? 'h-[calc(100vh-80px)]' : ''}>
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default Index;
