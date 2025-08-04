import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users,
  MessageSquare,
  Calendar,
  FileText,
  Video,
  Share2,
  Plus,
  Search,
  Filter,
  Clock,
  Star,
  CheckCircle,
  Circle,
  Send,
  Paperclip,
  Mic,
  Phone,
  Settings,
  Bell,
  Activity,
  TrendingUp,
  GitBranch,
  Code
} from "lucide-react";

const teamMembers = [
  { 
    id: 1, 
    name: 'Alex Thompson', 
    role: 'Lead Developer', 
    status: 'online', 
    avatar: '/placeholder.svg',
    lastActive: 'now',
    projects: ['ItJetApp Frontend', 'Mobile App'],
    skills: ['React', 'TypeScript', 'Node.js']
  },
  { 
    id: 2, 
    name: 'Sarah Chen', 
    role: 'UI/UX Designer', 
    status: 'busy', 
    avatar: '/placeholder.svg',
    lastActive: '5 min ago',
    projects: ['Website Redesign', 'Mobile UI'],
    skills: ['Figma', 'Design Systems', 'Prototyping']
  },
  { 
    id: 3, 
    name: 'Marcus Rodriguez', 
    role: 'Backend Engineer', 
    status: 'online', 
    avatar: '/placeholder.svg',
    lastActive: '2 min ago',
    projects: ['API Development', 'Database Design'],
    skills: ['Python', 'PostgreSQL', 'Docker']
  },
  { 
    id: 4, 
    name: 'Emily Watson', 
    role: 'Product Manager', 
    status: 'away', 
    avatar: '/placeholder.svg',
    lastActive: '1 hour ago',
    projects: ['Product Strategy', 'Client Relations'],
    skills: ['Agile', 'Stakeholder Management', 'Analytics']
  },
];

const recentActivity = [
  { user: 'Alex Thompson', action: 'pushed 3 commits to', target: 'main branch', time: '2 minutes ago', type: 'code' },
  { user: 'Sarah Chen', action: 'updated design for', target: 'Mobile App Landing', time: '15 minutes ago', type: 'design' },
  { user: 'Marcus Rodriguez', action: 'deployed', target: 'API v2.1.0 to staging', time: '1 hour ago', type: 'deployment' },
  { user: 'Emily Watson', action: 'scheduled meeting', target: 'Sprint Planning', time: '2 hours ago', type: 'meeting' },
  { user: 'Alex Thompson', action: 'reviewed PR', target: '#234 - Auth improvements', time: '3 hours ago', type: 'review' },
];

const activeProjects = [
  { 
    name: 'ItJetApp Frontend', 
    progress: 85, 
    team: ['Alex Thompson', 'Sarah Chen'], 
    deadline: '2024-02-15',
    status: 'on-track',
    tasks: { completed: 24, total: 28 }
  },
  { 
    name: 'Mobile App Development', 
    progress: 60, 
    team: ['Marcus Rodriguez', 'Sarah Chen'], 
    deadline: '2024-03-01',
    status: 'on-track',
    tasks: { completed: 18, total: 30 }
  },
  { 
    name: 'API Integration', 
    progress: 92, 
    team: ['Marcus Rodriguez', 'Alex Thompson'], 
    deadline: '2024-01-30',
    status: 'ahead',
    tasks: { completed: 23, total: 25 }
  },
  { 
    name: 'Client Dashboard', 
    progress: 45, 
    team: ['Emily Watson', 'Sarah Chen'], 
    deadline: '2024-02-28',
    status: 'at-risk',
    tasks: { completed: 9, total: 20 }
  },
];

const messages = [
  { id: 1, user: 'Alex Thompson', message: 'Just pushed the new authentication module. Ready for review!', time: '2 min ago', channel: 'development' },
  { id: 2, user: 'Sarah Chen', message: 'The new design mockups are in Figma. Take a look when you have a chance 🎨', time: '15 min ago', channel: 'design' },
  { id: 3, user: 'Marcus Rodriguez', message: 'Database migration completed successfully. All tests passing ✅', time: '1 hour ago', channel: 'backend' },
  { id: 4, user: 'Emily Watson', message: 'Client feedback meeting scheduled for tomorrow at 2 PM', time: '2 hours ago', channel: 'general' },
];

const upcomingMeetings = [
  { title: 'Sprint Planning', time: '9:00 AM', attendees: ['Alex', 'Sarah', 'Marcus', 'Emily'], type: 'planning' },
  { title: 'Client Review', time: '2:00 PM', attendees: ['Emily', 'Sarah'], type: 'client' },
  { title: 'Technical Standup', time: '4:00 PM', attendees: ['Alex', 'Marcus'], type: 'standup' },
  { title: 'Design Review', time: '5:30 PM', attendees: ['Sarah', 'Emily'], type: 'review' },
];

export function TeamCollaboration() {
  const [newMessage, setNewMessage] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('general');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-400';
      case 'busy': return 'bg-red-400';
      case 'away': return 'bg-yellow-400';
      default: return 'bg-gray-400';
    }
  };

  const getProjectStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'text-green-400';
      case 'on-track': return 'text-blue-400';
      case 'at-risk': return 'text-yellow-400';
      case 'delayed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'code': return GitBranch;
      case 'design': return FileText;
      case 'deployment': return Activity;
      case 'meeting': return Calendar;
      case 'review': return CheckCircle;
      default: return Activity;
    }
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      setNewMessage('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Team Collaboration</h1>
        <p className="text-muted-foreground">
          Enhanced team collaboration and communication tools for ItJetApp.net development
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-surface-elevated">
          <TabsTrigger value="overview">Team Overview</TabsTrigger>
          <TabsTrigger value="chat">Team Chat</TabsTrigger>
          <TabsTrigger value="projects">Active Projects</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              {/* Team Members */}
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Team Members
                  </CardTitle>
                  <CardDescription>Current team status and availability</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="flex items-start gap-4 p-4 bg-surface-elevated rounded-lg hover:bg-surface-hover transition-colors">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-surface-elevated ${getStatusColor(member.status)}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                          <p className="text-xs text-muted-foreground">Last active: {member.lastActive}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {member.skills.slice(0, 2).map((skill) => (
                              <Badge key={skill} className="bg-primary/20 text-primary border-primary/30 text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Video className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Latest team activities and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => {
                      const Icon = getActivityIcon(activity.type);
                      return (
                        <div key={index} className="flex items-start gap-3 p-3 bg-surface-elevated rounded-lg">
                          <Icon className="w-5 h-5 text-primary mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm text-foreground">
                              <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                              <span className="font-medium text-primary">{activity.target}</span>
                            </p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">Team Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-surface-elevated rounded-lg">
                      <div className="text-2xl font-bold text-green-400">4</div>
                      <div className="text-xs text-muted-foreground">Active Members</div>
                    </div>
                    <div className="text-center p-3 bg-surface-elevated rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">12</div>
                      <div className="text-xs text-muted-foreground">Projects</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-surface-elevated rounded-lg">
                      <div className="text-2xl font-bold text-purple-400">74</div>
                      <div className="text-xs text-muted-foreground">Tasks Done</div>
                    </div>
                    <div className="text-center p-3 bg-surface-elevated rounded-lg">
                      <div className="text-2xl font-bold text-yellow-400">98%</div>
                      <div className="text-xs text-muted-foreground">Efficiency</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Meetings */}
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Today's Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingMeetings.map((meeting, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-surface-elevated rounded-lg">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                        <div className="flex-1">
                          <h4 className="font-medium text-foreground text-sm">{meeting.title}</h4>
                          <p className="text-xs text-muted-foreground">{meeting.time}</p>
                          <p className="text-xs text-muted-foreground">{meeting.attendees.join(', ')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-lg">Channels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['general', 'development', 'design', 'backend'].map((channel) => (
                    <Button
                      key={channel}
                      variant={selectedChannel === channel ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setSelectedChannel(channel)}
                    >
                      # {channel}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="xl:col-span-3">
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300 h-[600px] flex flex-col">
                <CardHeader className="border-b border-border/50">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    #{selectedChannel}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col p-0">
                  <div className="flex-1 overflow-auto p-4 space-y-4">
                    {messages
                      .filter(msg => msg.channel === selectedChannel)
                      .map((message) => (
                        <div key={message.id} className="flex items-start gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>{message.user.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-foreground text-sm">{message.user}</span>
                              <span className="text-xs text-muted-foreground">{message.time}</span>
                            </div>
                            <p className="text-sm text-foreground">{message.message}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                  <div className="border-t border-border/50 p-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder={`Message #${selectedChannel}`}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="bg-surface-elevated border-border"
                      />
                      <Button variant="outline" size="sm">
                        <Paperclip className="w-4 h-4" />
                      </Button>
                      <Button onClick={sendMessage} className="bg-gradient-primary">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Active Projects
              </CardTitle>
              <CardDescription>Current project status and team assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {activeProjects.map((project) => (
                  <div key={project.name} className="p-4 bg-surface-elevated rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{project.name}</h3>
                        <p className="text-sm text-muted-foreground">Due: {project.deadline}</p>
                      </div>
                      <Badge className={`
                        ${project.status === 'ahead' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                          project.status === 'on-track' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                          project.status === 'at-risk' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-red-500/20 text-red-400 border-red-500/30'}
                      `}>
                        {project.status}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <div className="w-full bg-surface-hover rounded-full h-2">
                          <div 
                            className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {project.team.map((member, index) => (
                            <Avatar key={index} className="w-6 h-6 border-2 border-surface-elevated">
                              <AvatarFallback className="text-xs">{member.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {project.tasks.completed}/{project.tasks.total} tasks
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Team Calendar
              </CardTitle>
              <CardDescription>Upcoming meetings and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingMeetings.map((meeting, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg hover:bg-surface-hover transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{meeting.title}</h3>
                        <p className="text-sm text-muted-foreground">{meeting.time}</p>
                        <p className="text-xs text-muted-foreground">{meeting.attendees.join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Video className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}