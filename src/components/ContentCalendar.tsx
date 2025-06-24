
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Edit3, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ContentItem {
  id: string;
  title: string;
  platform: string;
  scheduledDate: string;
  status: 'planned' | 'drafted' | 'scheduled' | 'published';
  contentType: string;
}

const ContentCalendar = () => {
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'AI Tools for Productivity',
      platform: 'LinkedIn',
      scheduledDate: '2024-12-25',
      status: 'planned',
      contentType: 'Post'
    },
    {
      id: '2',
      title: 'Building Your Personal Brand',
      platform: 'Twitter',
      scheduledDate: '2024-12-26',
      status: 'drafted',
      contentType: 'Thread'
    }
  ]);

  const [newContent, setNewContent] = useState({
    title: '',
    platform: 'LinkedIn',
    scheduledDate: '',
    contentType: 'Post'
  });

  const addContent = () => {
    if (!newContent.title || !newContent.scheduledDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in title and scheduled date",
        variant: "destructive",
      });
      return;
    }

    const newItem: ContentItem = {
      id: Date.now().toString(),
      title: newContent.title,
      platform: newContent.platform,
      scheduledDate: newContent.scheduledDate,
      status: 'planned',
      contentType: newContent.contentType
    };

    setContentItems([...contentItems, newItem]);
    setNewContent({ title: '', platform: 'LinkedIn', scheduledDate: '', contentType: 'Post' });
    
    toast({
      title: "Content Added",
      description: "New content item added to your calendar",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planned': return 'bg-blue-100 text-blue-800';
      case 'drafted': return 'bg-yellow-100 text-yellow-800';
      case 'scheduled': return 'bg-purple-100 text-purple-800';
      case 'published': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'LinkedIn': return 'bg-blue-600';
      case 'Twitter': return 'bg-sky-500';
      case 'Instagram': return 'bg-pink-500';
      case 'YouTube': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-blue-500">
          <Calendar className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Content Calendar</h2>
          <p className="text-gray-600">Plan and manage your content schedule</p>
        </div>
      </div>

      {/* Add New Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Content
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              placeholder="Content title"
              value={newContent.title}
              onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
            />
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={newContent.platform}
              onChange={(e) => setNewContent({ ...newContent, platform: e.target.value })}
            >
              <option value="LinkedIn">LinkedIn</option>
              <option value="Twitter">Twitter</option>
              <option value="Instagram">Instagram</option>
              <option value="YouTube">YouTube</option>
            </select>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={newContent.contentType}
              onChange={(e) => setNewContent({ ...newContent, contentType: e.target.value })}
            >
              <option value="Post">Post</option>
              <option value="Thread">Thread</option>
              <option value="Carousel">Carousel</option>
              <option value="Video">Video</option>
              <option value="Story">Story</option>
            </select>
            <Input
              type="date"
              value={newContent.scheduledDate}
              onChange={(e) => setNewContent({ ...newContent, scheduledDate: e.target.value })}
            />
          </div>
          <Button onClick={addContent} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Content
          </Button>
        </CardContent>
      </Card>

      {/* Content List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Scheduled Content</h3>
        {contentItems.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No content scheduled yet. Add your first content item above!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {contentItems.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold">{item.title}</h4>
                        <Badge className={`text-xs ${getPlatformColor(item.platform)} text-white`}>
                          {item.platform}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.contentType}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {new Date(item.scheduledDate).toLocaleDateString()}
                        </div>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Edit3 className="h-4 w-4" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentCalendar;
