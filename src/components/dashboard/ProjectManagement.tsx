import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar,
  Clock,
  User,
  Zap,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  Filter,
  Search,
  MoreVertical,
  Rocket,
  Code,
  Smartphone,
  Globe
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  client: string;
  type: 'web' | 'mobile' | 'api';
  status: 'planning' | 'development' | 'testing' | 'deployment' | 'completed';
  progress: number;
  deadline: string;
  team: string[];
  priority: 'low' | 'medium' | 'high';
  budget: number;
}

const projects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform Redesign',
    client: 'TechCorp Inc.',
    type: 'web',
    status: 'development',
    progress: 75,
    deadline: '2024-02-15',
    team: ['Alice', 'Bob', 'Charlie'],
    priority: 'high',
    budget: 85000
  },
  {
    id: '2',
    name: 'Healthcare Mobile App',
    client: 'MedTech Solutions',
    type: 'mobile',
    status: 'testing',
    progress: 90,
    deadline: '2024-02-20',
    team: ['Diana', 'Eve', 'Frank'],
    priority: 'high',
    budget: 120000
  },
  {
    id: '3',
    name: 'Restaurant API Integration',
    client: 'FoodChain Ltd.',
    type: 'api',
    status: 'development',
    progress: 60,
    deadline: '2024-02-10',
    team: ['Grace', 'Henry'],
    priority: 'medium',
    budget: 45000
  },
  {
    id: '4',
    name: 'Educational Portal',
    client: 'EduTech Academy',
    type: 'web',
    status: 'planning',
    progress: 25,
    deadline: '2024-03-01',
    team: ['Ivy', 'Jack', 'Kate', 'Leo'],
    priority: 'medium',
    budget: 95000
  },
  {
    id: '5',
    name: 'Logistics Tracking App',
    client: 'ShipFast Corp.',
    type: 'mobile',
    status: 'deployment',
    progress: 95,
    deadline: '2024-02-05',
    team: ['Mia', 'Noah'],
    priority: 'high',
    budget: 75000
  }
];

const getStatusColor = (status: Project['status']) => {
  switch (status) {
    case 'planning': return 'bg-blue-100 text-blue-800';
    case 'development': return 'bg-yellow-100 text-yellow-800';
    case 'testing': return 'bg-purple-100 text-purple-800';
    case 'deployment': return 'bg-orange-100 text-orange-800';
    case 'completed': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: Project['priority']) => {
  switch (priority) {
    case 'high': return 'bg-red-100 text-red-800';
    case 'medium': return 'bg-yellow-100 text-yellow-800';
    case 'low': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getTypeIcon = (type: Project['type']) => {
  switch (type) {
    case 'web': return Globe;
    case 'mobile': return Smartphone;
    case 'api': return Code;
    default: return Rocket;
  }
};

export function ProjectManagement() {
  const [filter, setFilter] = useState<'all' | Project['status']>('all');
  const [search, setSearch] = useState('');

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status === filter;
    const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase()) ||
                         project.client.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const statusCounts = {
    planning: projects.filter(p => p.status === 'planning').length,
    development: projects.filter(p => p.status === 'development').length,
    testing: projects.filter(p => p.status === 'testing').length,
    deployment: projects.filter(p => p.status === 'deployment').length,
    completed: projects.filter(p => p.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Project Management</h1>
        <p className="text-muted-foreground">
          Real-time project tracking and team collaboration dashboard
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {Object.entries(statusCounts).map(([status, count]) => (
          <Card key={status} className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium capitalize">{status}</p>
                  <p className="text-2xl font-bold">{count}</p>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(status as Project['status'])}`}>
                  {status === 'completed' && <CheckCircle className="w-4 h-4" />}
                  {status === 'development' && <Code className="w-4 h-4" />}
                  {status === 'planning' && <Calendar className="w-4 h-4" />}
                  {status === 'testing' && <AlertCircle className="w-4 h-4" />}
                  {status === 'deployment' && <Rocket className="w-4 h-4" />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Actions */}
      <Card className="hover:shadow-elegant transition-all duration-300">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-gradient-primary' : ''}
              >
                All Projects
              </Button>
              {Object.keys(statusCounts).map((status) => (
                <Button
                  key={status}
                  variant={filter === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(status as Project['status'])}
                  className={filter === status ? 'bg-gradient-primary' : ''}
                >
                  <span className="capitalize">{status}</span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {statusCounts[status as keyof typeof statusCounts]}
                  </Badge>
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Button className="bg-gradient-primary hover:shadow-glow">
                <PlusCircle className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const TypeIcon = getTypeIcon(project.type);
          const daysUntilDeadline = Math.ceil((new Date(project.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          
          return (
            <Card key={project.id} className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <TypeIcon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold">{project.name}</CardTitle>
                      <CardDescription className="text-sm">{project.client}</CardDescription>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Status and Priority */}
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                  <Badge className={getPriorityColor(project.priority)}>
                    {project.priority} priority
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {project.type}
                  </Badge>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Project Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>Deadline</span>
                    </div>
                    <span className={`font-medium ${daysUntilDeadline < 7 ? 'text-red-600' : 'text-foreground'}`}>
                      {new Date(project.deadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>Days left</span>
                    </div>
                    <span className={`font-medium ${daysUntilDeadline < 7 ? 'text-red-600' : 'text-foreground'}`}>
                      {daysUntilDeadline} days
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>Team</span>
                    </div>
                    <span className="font-medium">{project.team.length} members</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-muted-foreground" />
                      <span>Budget</span>
                    </div>
                    <span className="font-medium">${project.budget.toLocaleString()}</span>
                  </div>
                </div>

                {/* Team Avatars */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Team:</span>
                  <div className="flex -space-x-2">
                    {project.team.slice(0, 3).map((member, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-medium border-2 border-background"
                      >
                        {member.charAt(0)}
                      </div>
                    ))}
                    {project.team.length > 3 && (
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-medium border-2 border-background">
                        +{project.team.length - 3}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1 bg-gradient-primary hover:shadow-glow">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button className="bg-gradient-primary hover:shadow-glow">
              <PlusCircle className="w-4 h-4 mr-2" />
              Create New Project
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}