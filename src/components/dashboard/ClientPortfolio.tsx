import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users,
  ExternalLink,
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Globe,
  Smartphone,
  Code,
  Award,
  Eye,
  ThumbsUp,
  MessageCircle,
  Filter
} from "lucide-react";

interface Client {
  id: string;
  name: string;
  industry: string;
  logo: string;
  projects: Project[];
  totalValue: number;
  satisfaction: number;
  since: string;
}

interface Project {
  id: string;
  name: string;
  type: 'web' | 'mobile' | 'api';
  status: 'completed' | 'ongoing' | 'maintenance';
  description: string;
  technologies: string[];
  completedDate: string;
  value: number;
  testimonial?: string;
  metrics: {
    users?: number;
    performance?: number;
    uptime?: number;
  };
}

const clients: Client[] = [
  {
    id: '1',
    name: 'TechCorp Inc.',
    industry: 'Technology',
    logo: '🏢',
    totalValue: 450000,
    satisfaction: 4.9,
    since: '2022',
    projects: [
      {
        id: '1',
        name: 'Enterprise Dashboard',
        type: 'web',
        status: 'completed',
        description: 'Comprehensive business intelligence platform with real-time analytics',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
        completedDate: '2024-01-15',
        value: 85000,
        testimonial: 'ItJetApp delivered beyond our expectations. The dashboard has transformed how we make data-driven decisions.',
        metrics: { users: 2500, performance: 95, uptime: 99.8 }
      },
      {
        id: '2',
        name: 'Mobile CRM',
        type: 'mobile',
        status: 'ongoing',
        description: 'Native mobile application for customer relationship management',
        technologies: ['React Native', 'TypeScript', 'Firebase'],
        completedDate: '2024-03-01',
        value: 120000,
        metrics: { users: 1200, performance: 92 }
      }
    ]
  },
  {
    id: '2',
    name: 'HealthTech Solutions',
    industry: 'Healthcare',
    logo: '🏥',
    totalValue: 320000,
    satisfaction: 4.8,
    since: '2023',
    projects: [
      {
        id: '3',
        name: 'Patient Portal',
        type: 'web',
        status: 'completed',
        description: 'Secure patient portal with telemedicine capabilities',
        technologies: ['Next.js', 'Python', 'MongoDB', 'WebRTC'],
        completedDate: '2023-11-20',
        value: 95000,
        testimonial: 'The patient portal has improved our patient engagement by 300%. Excellent work!',
        metrics: { users: 15000, performance: 98, uptime: 99.9 }
      },
      {
        id: '4',
        name: 'Healthcare API',
        type: 'api',
        status: 'maintenance',
        description: 'HIPAA-compliant API for healthcare data management',
        technologies: ['Node.js', 'Express', 'MongoDB', 'OAuth2'],
        completedDate: '2023-09-10',
        value: 65000,
        metrics: { performance: 97, uptime: 99.95 }
      }
    ]
  },
  {
    id: '3',
    name: 'RetailPro',
    industry: 'E-commerce',
    logo: '🛍️',
    totalValue: 275000,
    satisfaction: 4.7,
    since: '2023',
    projects: [
      {
        id: '5',
        name: 'E-commerce Platform',
        type: 'web',
        status: 'completed',
        description: 'Multi-vendor marketplace with advanced analytics',
        technologies: ['React', 'Laravel', 'MySQL', 'Stripe'],
        completedDate: '2023-12-05',
        value: 110000,
        testimonial: 'Sales increased by 250% after launching. The platform is incredibly robust and user-friendly.',
        metrics: { users: 8500, performance: 94, uptime: 99.5 }
      }
    ]
  }
];

export function ClientPortfolio() {
  const [selectedClient, setSelectedClient] = useState<Client>(clients[0]);
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'api'>('all');

  const filteredProjects = selectedClient.projects.filter(project => 
    filter === 'all' || project.type === filter
  );

  const getTypeIcon = (type: Project['type']) => {
    switch (type) {
      case 'web': return Globe;
      case 'mobile': return Smartphone;
      case 'api': return Code;
      default: return Globe;
    }
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'ongoing': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'maintenance': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const totalProjects = clients.reduce((sum, client) => sum + client.projects.length, 0);
  const totalValue = clients.reduce((sum, client) => sum + client.totalValue, 0);
  const avgSatisfaction = clients.reduce((sum, client) => sum + client.satisfaction, 0) / clients.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Client Portfolio</h1>
        <p className="text-muted-foreground">
          Showcase of successful client projects and case studies demonstrating our expertise
        </p>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Clients</p>
                <p className="text-2xl font-bold text-primary">{clients.length}</p>
              </div>
              <Users className="w-8 h-8 text-primary opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Projects Delivered</p>
                <p className="text-2xl font-bold text-green-400">{totalProjects}</p>
              </div>
              <Award className="w-8 h-8 text-green-400 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold text-blue-400">${(totalValue / 1000)}K</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-400 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Satisfaction</p>
                <p className="text-2xl font-bold text-yellow-400">{avgSatisfaction.toFixed(1)}/5</p>
              </div>
              <Star className="w-8 h-8 text-yellow-400 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Client List */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Our Clients
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {clients.map((client) => (
                  <div
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedClient.id === client.id 
                        ? 'bg-gradient-primary text-primary-foreground shadow-glow' 
                        : 'bg-surface-elevated hover:bg-surface-hover'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{client.logo}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{client.name}</p>
                        <p className="text-xs opacity-80">{client.industry}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Star className="w-3 h-3 text-yellow-400" />
                          <span className="text-xs">{client.satisfaction}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Client Details & Projects */}
        <div className="lg:col-span-3 space-y-6">
          {/* Client Overview */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{selectedClient.logo}</span>
                  <div>
                    <CardTitle className="text-2xl">{selectedClient.name}</CardTitle>
                    <CardDescription className="text-lg">{selectedClient.industry}</CardDescription>
                  </div>
                </div>
                <Button className="bg-gradient-primary hover:shadow-glow">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Website
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selectedClient.projects.length}</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">${(selectedClient.totalValue / 1000)}K</div>
                  <div className="text-sm text-muted-foreground">Total Value</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{selectedClient.satisfaction}</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">Since {selectedClient.since}</div>
                  <div className="text-sm text-muted-foreground">Partnership</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Filters */}
          <Card className="bg-gradient-surface border-border/50 shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filter Projects:</span>
                <div className="flex gap-2">
                  {['all', 'web', 'mobile', 'api'].map((type) => (
                    <Button
                      key={type}
                      variant={filter === type ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFilter(type as any)}
                      className={filter === type ? 'bg-gradient-primary' : ''}
                    >
                      {type === 'all' ? 'All Projects' : type.charAt(0).toUpperCase() + type.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project) => {
              const TypeIcon = getTypeIcon(project.type);
              
              return (
                <Card key={project.id} className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                  <CardHeader className="border-b border-border/50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <TypeIcon className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{project.name}</CardTitle>
                          <CardDescription>{project.type} application</CardDescription>
                        </div>
                      </div>
                      <Badge className={`border ${getStatusColor(project.status)}`}>
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 pt-6">
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Metrics */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-4 text-center">
                        {project.metrics.users && (
                          <div>
                            <div className="text-lg font-bold text-primary">{project.metrics.users.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">Users</div>
                          </div>
                        )}
                        {project.metrics.performance && (
                          <div>
                            <div className="text-lg font-bold text-green-400">{project.metrics.performance}%</div>
                            <div className="text-xs text-muted-foreground">Performance</div>
                          </div>
                        )}
                        {project.metrics.uptime && (
                          <div>
                            <div className="text-lg font-bold text-blue-400">{project.metrics.uptime}%</div>
                            <div className="text-xs text-muted-foreground">Uptime</div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Testimonial */}
                    {project.testimonial && (
                      <div className="bg-surface-elevated p-4 rounded-lg border-l-4 border-primary">
                        <p className="text-sm italic text-muted-foreground">"{project.testimonial}"</p>
                      </div>
                    )}

                    {/* Project Details */}
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>Completed: {new Date(project.completedDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">${project.value.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1 bg-gradient-primary hover:shadow-glow">
                        <Eye className="w-4 h-4 mr-2" />
                        View Case Study
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}