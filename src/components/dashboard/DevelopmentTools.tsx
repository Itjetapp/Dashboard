import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Terminal,
  Code,
  GitBranch,
  Package,
  Play,
  Square,
  Download,
  Upload,
  Folder,
  File,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  Server,
  Database,
  Cloud,
  Settings,
  Monitor,
  Activity
} from "lucide-react";

const buildLogs = [
  { time: '14:32:15', type: 'info', message: 'Starting build process for ItJetApp v2.1.0' },
  { time: '14:32:16', type: 'info', message: 'Installing dependencies...' },
  { time: '14:32:22', type: 'success', message: 'Dependencies installed successfully' },
  { time: '14:32:23', type: 'info', message: 'Running TypeScript compiler...' },
  { time: '14:32:25', type: 'success', message: 'TypeScript compilation completed' },
  { time: '14:32:26', type: 'info', message: 'Bundling assets with Vite...' },
  { time: '14:32:30', type: 'success', message: 'Build completed successfully in 15.2s' },
];

const deploymentPipeline = [
  { stage: 'Build', status: 'completed', duration: '2m 15s' },
  { stage: 'Test', status: 'completed', duration: '1m 30s' },
  { stage: 'Security Scan', status: 'completed', duration: '45s' },
  { stage: 'Deploy to Staging', status: 'running', duration: '30s' },
  { stage: 'Deploy to Production', status: 'pending', duration: '' },
];

const performanceMetrics = [
  { metric: 'Build Time', value: '2m 15s', change: '-15%', trend: 'up' },
  { metric: 'Bundle Size', value: '1.2MB', change: '-8%', trend: 'up' },
  { metric: 'Test Coverage', value: '94.2%', change: '+2.1%', trend: 'up' },
  { metric: 'Deploy Success', value: '99.1%', change: '+0.5%', trend: 'up' },
];

const repositories = [
  { name: 'itjetapp-frontend', branch: 'main', commits: 127, status: 'active' },
  { name: 'itjetapp-backend', branch: 'develop', commits: 89, status: 'active' },
  { name: 'mobile-app-ios', branch: 'feature/auth', commits: 45, status: 'building' },
  { name: 'shared-components', branch: 'main', commits: 203, status: 'active' },
];

export function DevelopmentTools() {
  const [selectedRepo, setSelectedRepo] = useState('itjetapp-frontend');
  const [command, setCommand] = useState('npm run build');
  const [isRunning, setIsRunning] = useState(false);
  const [dockerCommand, setDockerCommand] = useState('docker build -t itjetapp:latest .');

  const runCommand = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'running': return 'text-blue-400';
      case 'pending': return 'text-gray-400';
      case 'failed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getLogTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-yellow-400';
      default: return 'text-blue-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Development Tools</h1>
        <p className="text-muted-foreground">
          Advanced development environment with integrated CI/CD, testing, and deployment tools
        </p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric) => (
          <Card key={metric.metric} className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                </div>
                <div className="flex items-center gap-1 text-green-400">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">{metric.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="cicd" className="space-y-6">
        <TabsList className="bg-surface-elevated">
          <TabsTrigger value="cicd">CI/CD Pipeline</TabsTrigger>
          <TabsTrigger value="terminal">Terminal</TabsTrigger>
          <TabsTrigger value="repositories">Repositories</TabsTrigger>
          <TabsTrigger value="docker">Docker</TabsTrigger>
        </TabsList>

        <TabsContent value="cicd" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-primary" />
                    Deployment Pipeline
                  </CardTitle>
                  <CardDescription>Current deployment status for ItJetApp v2.1.0</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {deploymentPipeline.map((stage, index) => (
                    <div key={stage.stage} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${
                          stage.status === 'completed' ? 'bg-green-400' :
                          stage.status === 'running' ? 'bg-blue-400 animate-pulse' :
                          'bg-gray-500'
                        }`} />
                        <div>
                          <h3 className="font-semibold text-foreground">{stage.stage}</h3>
                          <p className="text-sm text-muted-foreground">
                            {stage.status === 'pending' ? 'Waiting to start' : 
                             stage.status === 'running' ? 'In progress...' : 'Completed'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {stage.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-400" />}
                        {stage.status === 'running' && <Activity className="w-5 h-5 text-blue-400 animate-pulse" />}
                        {stage.status === 'pending' && <Clock className="w-5 h-5 text-gray-400" />}
                        {stage.duration && (
                          <p className="text-sm text-muted-foreground mt-1">{stage.duration}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-primary" />
                  Build Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-auto bg-surface-elevated rounded-lg p-4 font-mono text-sm">
                  {buildLogs.map((log, index) => (
                    <div key={index} className="flex gap-3">
                      <span className="text-muted-foreground">{log.time}</span>
                      <span className={getLogTypeColor(log.type)}>[{log.type.toUpperCase()}]</span>
                      <span className="text-foreground">{log.message}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="terminal" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                Integrated Terminal
              </CardTitle>
              <CardDescription>Execute commands directly in the development environment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="Enter command..."
                  className="bg-surface-elevated border-border font-mono"
                  onKeyPress={(e) => e.key === 'Enter' && runCommand()}
                />
                <Button 
                  onClick={runCommand}
                  disabled={isRunning}
                  className="bg-gradient-primary hover:shadow-glow"
                >
                  {isRunning ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isRunning ? 'Stop' : 'Run'}
                </Button>
              </div>
              
              <div className="bg-black rounded-lg p-4 font-mono text-sm text-green-400 min-h-64 max-h-96 overflow-auto">
                <div className="text-blue-400">$ {command}</div>
                {isRunning ? (
                  <div className="animate-pulse">
                    <div>Running command...</div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                ) : (
                  <div className="mt-2">
                    <div>✓ Command executed successfully</div>
                    <div className="text-gray-400">Output: Build completed in 15.2 seconds</div>
                    <div className="text-gray-400">Files generated: 25</div>
                    <div className="text-gray-400">Bundle size: 1.2MB</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="repositories" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-primary" />
                Repository Management
              </CardTitle>
              <CardDescription>Active repositories and version control</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {repositories.map((repo) => (
                  <div key={repo.name} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg hover:bg-surface-hover transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Code className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{repo.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <GitBranch className="w-4 h-4" />
                          {repo.branch}
                          <span>•</span>
                          <span>{repo.commits} commits</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`
                        ${repo.status === 'active' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                          repo.status === 'building' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : 
                          'bg-gray-500/20 text-gray-400 border-gray-500/30'}
                      `}>
                        {repo.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="docker" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Docker Commands
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={dockerCommand}
                    onChange={(e) => setDockerCommand(e.target.value)}
                    placeholder="Docker command..."
                    className="bg-surface-elevated border-border font-mono"
                  />
                  <Button className="bg-gradient-primary hover:shadow-glow">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {[
                    'docker build -t itjetapp:latest .',
                    'docker run -p 3000:3000 itjetapp:latest',
                    'docker-compose up -d',
                    'docker ps -a'
                  ].map((cmd) => (
                    <Button 
                      key={cmd}
                      variant="outline" 
                      className="w-full justify-start font-mono text-sm"
                      onClick={() => setDockerCommand(cmd)}
                    >
                      {cmd}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-primary" />
                  Container Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'itjetapp-frontend', status: 'running', port: '3000' },
                    { name: 'itjetapp-backend', status: 'running', port: '8000' },
                    { name: 'redis-cache', status: 'running', port: '6379' },
                    { name: 'postgres-db', status: 'running', port: '5432' },
                  ].map((container) => (
                    <div key={container.name} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span className="font-medium text-foreground">{container.name}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        :{container.port}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}