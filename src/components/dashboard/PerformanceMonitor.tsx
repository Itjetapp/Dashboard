import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Activity,
  Zap,
  Server,
  Database,
  Globe,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Monitor,
  Cpu,
  HardDrive,
  Wifi,
  BarChart3,
  RefreshCw
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from 'recharts';

const performanceData = [
  { time: '00:00', cpu: 45, memory: 62, network: 12, response: 120 },
  { time: '04:00', cpu: 32, memory: 58, network: 8, response: 95 },
  { time: '08:00', cpu: 78, memory: 71, network: 25, response: 180 },
  { time: '12:00', cpu: 85, memory: 76, network: 35, response: 220 },
  { time: '16:00', cpu: 92, memory: 82, network: 42, response: 250 },
  { time: '20:00', cpu: 68, memory: 69, network: 28, response: 165 },
];

const realTimeMetrics = [
  { metric: 'CPU Usage', value: '67.2%', status: 'normal', icon: Cpu },
  { metric: 'Memory Usage', value: '71.8%', status: 'warning', icon: HardDrive },
  { metric: 'Network I/O', value: '23.5 MB/s', status: 'normal', icon: Wifi },
  { metric: 'Response Time', value: '165ms', status: 'normal', icon: Clock },
];

const serverStatus = [
  { name: 'Web Server (Nginx)', status: 'healthy', uptime: '99.9%', lastCheck: '2 minutes ago' },
  { name: 'Application Server', status: 'healthy', uptime: '99.7%', lastCheck: '1 minute ago' },
  { name: 'Database Server', status: 'warning', uptime: '98.2%', lastCheck: '30 seconds ago' },
  { name: 'Cache Server (Redis)', status: 'healthy', uptime: '99.8%', lastCheck: '1 minute ago' },
  { name: 'CDN Edge Nodes', status: 'healthy', uptime: '99.9%', lastCheck: '45 seconds ago' },
];

const errorLogs = [
  { time: '14:32:15', level: 'ERROR', service: 'API Gateway', message: 'Rate limit exceeded for client IP 192.168.1.100' },
  { time: '14:28:42', level: 'WARN', service: 'Database', message: 'Connection pool near capacity (85%)' },
  { time: '14:25:10', level: 'ERROR', service: 'Auth Service', message: 'JWT token validation failed' },
  { time: '14:20:33', level: 'WARN', service: 'File Storage', message: 'Storage capacity at 92%' },
];

const applicationMetrics = [
  { name: 'ItJetApp Frontend', requests: '12.5K/hr', errors: '0.2%', avgResponse: '85ms' },
  { name: 'ItJetApp API', requests: '8.2K/hr', errors: '0.1%', avgResponse: '120ms' },
  { name: 'Mobile App Backend', requests: '5.1K/hr', errors: '0.3%', avgResponse: '95ms' },
  { name: 'Payment Gateway', requests: '1.8K/hr', errors: '0.0%', avgResponse: '450ms' },
];

export function PerformanceMonitor() {
  const [isLive, setIsLive] = useState(true);
  const [currentData, setCurrentData] = useState(performanceData);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setCurrentData(prev => {
        const newData = [...prev];
        const lastEntry = newData[newData.length - 1];
        const newEntry = {
          time: new Date().toLocaleTimeString().slice(0, 5),
          cpu: Math.max(10, Math.min(95, lastEntry.cpu + (Math.random() - 0.5) * 20)),
          memory: Math.max(30, Math.min(90, lastEntry.memory + (Math.random() - 0.5) * 10)),
          network: Math.max(5, Math.min(50, lastEntry.network + (Math.random() - 0.5) * 15)),
          response: Math.max(50, Math.min(300, lastEntry.response + (Math.random() - 0.5) * 50)),
        };
        return [...newData.slice(1), newEntry];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      case 'normal': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'critical': return XCircle;
      case 'normal': return CheckCircle;
      default: return Clock;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR': return 'text-red-400';
      case 'WARN': return 'text-yellow-400';
      case 'INFO': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Performance Monitor</h1>
        <p className="text-muted-foreground">
          Real-time application performance monitoring and system health analytics
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant={isLive ? "default" : "outline"}
            onClick={() => setIsLive(!isLive)}
            className={isLive ? "bg-gradient-primary" : ""}
          >
            {isLive ? <Activity className="w-4 h-4 mr-2 animate-pulse" /> : <Activity className="w-4 h-4 mr-2" />}
            {isLive ? 'Live Monitoring' : 'Paused'}
          </Button>
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
            All Systems Operational
          </Badge>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {realTimeMetrics.map((metric) => {
          const Icon = metric.icon;
          const StatusIcon = getStatusIcon(metric.status);
          return (
            <Card key={metric.metric} className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                      <p className="text-xl font-bold text-foreground">{metric.value}</p>
                    </div>
                  </div>
                  <StatusIcon className={`w-5 h-5 ${getStatusColor(metric.status)}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="realtime" className="space-y-6">
        <TabsList className="bg-surface-elevated">
          <TabsTrigger value="realtime">Real-time Analytics</TabsTrigger>
          <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="logs">Error Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  CPU & Memory Usage
                </CardTitle>
                <CardDescription>Real-time system resource utilization</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={currentData}>
                    <defs>
                      <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Area 
                      type="monotone" 
                      dataKey="cpu" 
                      stroke="hsl(var(--primary))" 
                      fill="url(#cpuGradient)"
                      strokeWidth={2}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="memory" 
                      stroke="#8b5cf6" 
                      fill="url(#memoryGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Network & Response Time
                </CardTitle>
                <CardDescription>Network throughput and API response metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Line 
                      type="monotone" 
                      dataKey="network" 
                      stroke="#06b6d4" 
                      strokeWidth={2}
                      dot={{ fill: '#06b6d4', strokeWidth: 2, r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="response" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="infrastructure" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5 text-primary" />
                Infrastructure Health
              </CardTitle>
              <CardDescription>Server status and uptime monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {serverStatus.map((server) => {
                  const StatusIcon = getStatusIcon(server.status);
                  return (
                    <div key={server.name} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg">
                      <div className="flex items-center gap-4">
                        <StatusIcon className={`w-5 h-5 ${getStatusColor(server.status)}`} />
                        <div>
                          <h3 className="font-semibold text-foreground">{server.name}</h3>
                          <p className="text-sm text-muted-foreground">Last check: {server.lastCheck}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">{server.uptime}</p>
                        <Badge className={`
                          ${server.status === 'healthy' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                            server.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-red-500/20 text-red-400 border-red-500/30'}
                        `}>
                          {server.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-primary" />
                Application Performance
              </CardTitle>
              <CardDescription>Service-level performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applicationMetrics.map((app) => (
                  <div key={app.name} className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{app.name}</h3>
                        <p className="text-sm text-muted-foreground">{app.requests} requests</p>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">Error Rate:</span>
                        <span className="text-sm font-medium text-green-400">{app.errors}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">Avg Response:</span>
                        <span className="text-sm font-medium text-foreground">{app.avgResponse}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary" />
                Error Logs & Alerts
              </CardTitle>
              <CardDescription>Recent system errors and warnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-auto">
                {errorLogs.map((log, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-surface-elevated rounded-lg">
                    <Badge className={`
                      ${log.level === 'ERROR' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        log.level === 'WARN' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-blue-500/20 text-blue-400 border-blue-500/30'}
                    `}>
                      {log.level}
                    </Badge>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{log.service}</span>
                        <span className="text-xs text-muted-foreground">{log.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{log.message}</p>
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