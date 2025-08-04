import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bot,
  MessageSquare,
  Code,
  Lightbulb,
  Zap,
  Send,
  Mic,
  Paperclip,
  Star,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Download,
  RefreshCw,
  Settings,
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  FileText,
  Search,
  Play,
  Pause,
  Bug
} from "lucide-react";

const aiCapabilities = [
  { name: 'Code Generation', description: 'Generate React, TypeScript, and backend code', usage: '89%' },
  { name: 'Bug Detection', description: 'Identify and suggest fixes for code issues', usage: '94%' },
  { name: 'Architecture Review', description: 'Analyze and improve system design', usage: '76%' },
  { name: 'Documentation', description: 'Auto-generate technical documentation', usage: '82%' },
  { name: 'Testing Strategies', description: 'Create comprehensive test suites', usage: '71%' },
  { name: 'Performance Optimization', description: 'Suggest performance improvements', usage: '68%' },
];

const conversationHistory = [
  {
    id: 1,
    type: 'user',
    message: 'Help me optimize this React component for better performance',
    time: '2 minutes ago',
    attachments: ['UserProfile.tsx']
  },
  {
    id: 2,
    type: 'ai',
    message: `I've analyzed your UserProfile component. Here are several optimization suggestions:

1. **Memoization**: Use React.memo() to prevent unnecessary re-renders
2. **Lazy Loading**: Implement lazy loading for the avatar image
3. **State Optimization**: Move expensive calculations to useMemo
4. **Event Handler Optimization**: Use useCallback for event handlers

Would you like me to generate the optimized code?`,
    time: '1 minute ago',
    rating: null
  },
  {
    id: 3,
    type: 'user',
    message: 'Yes, please generate the optimized version',
    time: '30 seconds ago',
    attachments: []
  },
  {
    id: 4,
    type: 'ai',
    message: `Here's your optimized UserProfile component:

\`\`\`tsx
import React, { memo, useCallback, useMemo } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface UserProfileProps {
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    lastLogin: Date;
  };
  onEdit: (userId: string) => void;
}

const UserProfile = memo(({ user, onEdit }: UserProfileProps) => {
  const handleEdit = useCallback(() => {
    onEdit(user.id);
  }, [user.id, onEdit]);

  const formattedLastLogin = useMemo(() => {
    return new Intl.RelativeTimeFormatter('en', { numeric: 'auto' })
      .format(Math.floor((user.lastLogin.getTime() - Date.now()) / (1000 * 60 * 60 * 24)), 'day');
  }, [user.lastLogin]);

  return (
    <div className="flex items-center gap-3 p-4 bg-card rounded-lg">
      <Avatar className="w-12 h-12">
        <AvatarImage 
          src={user.avatar} 
          alt={user.name}
          loading="lazy"
        />
        <AvatarFallback>
          {user.name.split(' ').map(n => n[0]).join('')}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h3 className="font-semibold">{user.name}</h3>
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <p className="text-xs text-muted-foreground">Last login: {formattedLastLogin}</p>
      </div>
      <Button onClick={handleEdit} variant="outline" size="sm">
        Edit
      </Button>
    </div>
  );
});

UserProfile.displayName = 'UserProfile';

export default UserProfile;
\`\`\`

Key improvements:
✅ Wrapped in React.memo() for render optimization
✅ Used useCallback for the edit handler
✅ Memoized date formatting calculation
✅ Added lazy loading for avatar image
✅ Added displayName for better debugging`,
    time: 'just now',
    rating: null,
    codeBlocks: 1
  }
];

const aiInsights = [
  { 
    title: 'Code Quality Score',
    value: '94.2%',
    change: '+2.3%',
    description: 'Overall codebase health and maintainability'
  },
  { 
    title: 'Security Score',
    value: '97.8%',
    change: '+1.1%',
    description: 'Security vulnerabilities and best practices'
  },
  { 
    title: 'Performance Score',
    value: '89.5%',
    change: '+5.7%',
    description: 'Application performance and optimization'
  },
  { 
    title: 'Test Coverage',
    value: '92.1%',
    change: '+3.2%',
    description: 'Automated test coverage across codebase'
  }
];

const quickActions = [
  { icon: Code, label: 'Generate Component', description: 'Create new React components' },
  { icon: Bug, label: 'Debug Code', description: 'Find and fix bugs automatically' },
  { icon: FileText, label: 'Write Documentation', description: 'Generate comprehensive docs' },
  { icon: TrendingUp, label: 'Optimize Performance', description: 'Improve app performance' },
  { icon: Target, label: 'Code Review', description: 'Review code quality and style' },
  { icon: Sparkles, label: 'Refactor Code', description: 'Improve code structure' }
];

export function AIAssistant() {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const sendMessage = () => {
    if (message.trim()) {
      setIsTyping(true);
      // Simulate AI response
      setTimeout(() => {
        setIsTyping(false);
      }, 2000);
      setMessage('');
    }
  };

  const handleQuickAction = (action: string) => {
    setMessage(`Help me ${action.toLowerCase()}`);
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => setIsListening(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground">
          Intelligent AI-powered development assistance for enhanced productivity
        </p>
      </div>

      {/* AI Insights Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aiInsights.map((insight) => (
          <Card key={insight.title} className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{insight.title}</p>
                  <p className="text-2xl font-bold text-foreground">{insight.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                </div>
                <div className="flex items-center gap-1 text-green-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">{insight.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="chat" className="space-y-6">
        <TabsList className="bg-surface-elevated">
          <TabsTrigger value="chat">AI Chat</TabsTrigger>
          <TabsTrigger value="capabilities">AI Capabilities</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
          <TabsTrigger value="settings">AI Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Quick Actions Sidebar */}
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action) => (
                  <Button
                    key={action.label}
                    variant="outline"
                    className="w-full justify-start h-auto p-3"
                    onClick={() => handleQuickAction(action.label)}
                  >
                    <div className="flex items-start gap-3">
                      <action.icon className="w-4 h-4 text-primary mt-0.5" />
                      <div className="text-left">
                        <div className="font-medium text-sm">{action.label}</div>
                        <div className="text-xs text-muted-foreground">{action.description}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Main Chat Interface */}
            <div className="xl:col-span-3">
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300 h-[700px] flex flex-col">
                <CardHeader className="border-b border-border/50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="w-5 h-5 text-primary" />
                      ItJetApp AI Assistant
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        Online
                      </Badge>
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col p-0">
                  {/* Conversation Area */}
                  <div className="flex-1 overflow-auto p-4 space-y-4">
                    {conversationHistory.map((msg) => (
                      <div key={msg.id} className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.type === 'ai' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                              <Bot className="w-4 h-4" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                        
                        <div className={`max-w-[80%] ${msg.type === 'user' ? 'order-first' : ''}`}>
                          <div className={`p-3 rounded-lg ${
                            msg.type === 'user' 
                              ? 'bg-gradient-primary text-primary-foreground ml-auto' 
                              : 'bg-surface-elevated'
                          }`}>
                            <div className="whitespace-pre-wrap text-sm">{msg.message}</div>
                            {msg.attachments && msg.attachments.length > 0 && (
                              <div className="mt-2 flex gap-2">
                                {msg.attachments.map((file, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    <Paperclip className="w-3 h-3 mr-1" />
                                    {file}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-muted-foreground">{msg.time}</span>
                            {msg.type === 'ai' && (
                              <div className="flex gap-1">
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <ThumbsUp className="w-3 h-3" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <ThumbsDown className="w-3 h-3" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <Copy className="w-3 h-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {msg.type === 'user' && (
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>You</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}
                    
                    {isTyping && (
                      <div className="flex gap-3 justify-start">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                            <Bot className="w-4 h-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-surface-elevated p-3 rounded-lg">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Input Area */}
                  <div className="border-t border-border/50 p-4">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <Textarea
                          placeholder="Ask AI anything about your code, architecture, or development..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                          className="bg-surface-elevated border-border resize-none min-h-[60px]"
                          rows={2}
                        />
                        <div className="absolute bottom-2 right-2 flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`h-6 w-6 p-0 ${isListening ? 'text-red-400' : ''}`}
                            onClick={toggleListening}
                          >
                            <Mic className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <Paperclip className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <Button 
                        onClick={sendMessage} 
                        disabled={!message.trim()}
                        className="bg-gradient-primary hover:shadow-glow self-end"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="capabilities" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                AI Capabilities & Usage
              </CardTitle>
              <CardDescription>Available AI features and their current utilization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aiCapabilities.map((capability) => (
                  <div key={capability.name} className="p-4 bg-surface-elevated rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{capability.name}</h3>
                        <p className="text-sm text-muted-foreground">{capability.description}</p>
                      </div>
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Usage This Month</span>
                        <span className="font-medium">{capability.usage}</span>
                      </div>
                      <div className="w-full bg-surface-hover rounded-full h-2">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: capability.usage }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle>AI Usage Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-surface-elevated rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">2.4K</div>
                    <div className="text-xs text-muted-foreground">Total Queries</div>
                  </div>
                  <div className="text-center p-3 bg-surface-elevated rounded-lg">
                    <div className="text-2xl font-bold text-green-400">98.2%</div>
                    <div className="text-xs text-muted-foreground">Accuracy Rate</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-surface-elevated rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">1.8s</div>
                    <div className="text-xs text-muted-foreground">Avg Response</div>
                  </div>
                  <div className="text-center p-3 bg-surface-elevated rounded-lg">
                    <div className="text-2xl font-bold text-yellow-400">4.9/5</div>
                    <div className="text-xs text-muted-foreground">User Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle>Recent Improvements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { improvement: 'Enhanced code generation accuracy', impact: '+15%' },
                  { improvement: 'Faster response times', impact: '+32%' },
                  { improvement: 'Better context understanding', impact: '+28%' },
                  { improvement: 'Improved debugging suggestions', impact: '+22%' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg">
                    <span className="text-sm text-foreground">{item.improvement}</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {item.impact}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                AI Assistant Settings
              </CardTitle>
              <CardDescription>Configure your AI assistant preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Response Preferences</h3>
                  <div className="space-y-3">
                    {[
                      { setting: 'Detailed Explanations', enabled: true },
                      { setting: 'Code Examples', enabled: true },
                      { setting: 'Alternative Solutions', enabled: false },
                      { setting: 'Performance Tips', enabled: true },
                    ].map((item) => (
                      <div key={item.setting} className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{item.setting}</span>
                        <div className={`w-10 h-6 rounded-full ${item.enabled ? 'bg-primary' : 'bg-surface-hover'} relative cursor-pointer transition-colors`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${item.enabled ? 'translate-x-5' : 'translate-x-1'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Notification Settings</h3>
                  <div className="space-y-3">
                    {[
                      { setting: 'Code Review Alerts', enabled: true },
                      { setting: 'Security Warnings', enabled: true },
                      { setting: 'Performance Suggestions', enabled: false },
                      { setting: 'Daily AI Summary', enabled: true },
                    ].map((item) => (
                      <div key={item.setting} className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{item.setting}</span>
                        <div className={`w-10 h-6 rounded-full ${item.enabled ? 'bg-primary' : 'bg-surface-hover'} relative cursor-pointer transition-colors`}>
                          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${item.enabled ? 'translate-x-5' : 'translate-x-1'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}