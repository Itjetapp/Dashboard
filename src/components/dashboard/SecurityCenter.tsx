import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Key,
  Fingerprint,
  Globe,
  Server,
  Database,
  Activity,
  Settings,
  RefreshCw,
  Download,
  Search,
  Filter,
  TrendingUp,
  Users,
  Terminal
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const securityMetrics = [
  { metric: 'Security Score', value: '94.5%', status: 'excellent', change: '+2.1%' },
  { metric: 'Active Threats', value: '0', status: 'secure', change: '-3' },
  { metric: 'Failed Logins', value: '12', status: 'normal', change: '+5' },
  { metric: 'SSL Certificate', value: 'Valid', status: 'secure', change: '89 days' },
];

const threatData = [
  { time: '00:00', blocked: 23, scanned: 1240, threats: 0 },
  { time: '04:00', blocked: 18, scanned: 890, threats: 1 },
  { time: '08:00', blocked: 45, scanned: 2150, threats: 2 },
  { time: '12:00', blocked: 67, scanned: 3200, threats: 3 },
  { time: '16:00', blocked: 52, scanned: 2890, threats: 1 },
  { time: '20:00', blocked: 34, scanned: 1850, threats: 0 },
];

const vulnerabilityData = [
  { severity: 'Critical', count: 0, color: '#ef4444' },
  { severity: 'High', count: 1, color: '#f97316' },
  { severity: 'Medium', count: 5, color: '#eab308' },
  { severity: 'Low', count: 12, color: '#22c55e' },
];

const securityEvents = [
  { time: '14:32:15', type: 'blocked', severity: 'high', source: '192.168.1.100', event: 'SQL injection attempt blocked' },
  { time: '14:28:42', type: 'alert', severity: 'medium', source: '10.0.0.25', event: 'Multiple failed login attempts' },
  { time: '14:25:10', type: 'blocked', severity: 'high', source: '203.0.113.5', event: 'DDoS attack mitigated' },
  { time: '14:20:33', type: 'warning', severity: 'low', source: 'internal', event: 'Unusual API usage pattern detected' },
  { time: '14:15:22', type: 'info', severity: 'low', source: 'system', event: 'Security scan completed successfully' },
];

const activeUsers = [
  { user: 'admin@itjetapp.net', role: 'Administrator', location: 'New York', lastActive: '2 minutes ago', sessions: 2 },
  { user: 'dev@itjetapp.net', role: 'Developer', location: 'San Francisco', lastActive: '15 minutes ago', sessions: 1 },
  { user: 'client@example.com', role: 'Client', location: 'London', lastActive: '1 hour ago', sessions: 1 },
  { user: 'support@itjetapp.net', role: 'Support', location: 'Toronto', lastActive: '3 hours ago', sessions: 1 },
];

const permissions = [
  { resource: 'API Endpoints', read: true, write: true, admin: true },
  { resource: 'User Management', read: true, write: false, admin: true },
  { resource: 'Analytics Data', read: true, write: false, admin: false },
  { resource: 'System Settings', read: false, write: false, admin: true },
  { resource: 'Billing Info', read: true, write: true, admin: true },
];

export function SecurityCenter() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': case 'secure': return 'text-green-400';
      case 'good': case 'normal': return 'text-blue-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-blue-400';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'blocked': return Shield;
      case 'alert': return AlertTriangle;
      case 'warning': return Eye;
      default: return Activity;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Security Center</h1>
        <p className="text-muted-foreground">
          Advanced security monitoring, threat detection, and access control for ItJetApp.net
        </p>
      </div>

      {/* Security Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityMetrics.map((metric) => (
          <Card key={metric.metric} className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                </div>
                <div className="flex flex-col items-end">
                  <div className={`w-3 h-3 rounded-full ${
                    metric.status === 'excellent' || metric.status === 'secure' ? 'bg-green-400' :
                    metric.status === 'normal' ? 'bg-blue-400' :
                    metric.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                  }`} />
                  <span className={`text-sm font-medium mt-1 ${getStatusColor(metric.status)}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-surface-elevated">
          <TabsTrigger value="overview">Security Overview</TabsTrigger>
          <TabsTrigger value="threats">Threat Detection</TabsTrigger>
          <TabsTrigger value="access">Access Control</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      Security Events Timeline
                    </CardTitle>
                    <select 
                      value={selectedTimeframe}
                      onChange={(e) => setSelectedTimeframe(e.target.value)}
                      className="px-3 py-1 bg-surface-elevated border border-border rounded-md text-foreground text-sm"
                    >
                      <option value="1h">Last Hour</option>
                      <option value="24h">Last 24 Hours</option>
                      <option value="7d">Last 7 Days</option>
                    </select>
                  </div>
                  <CardDescription>Real-time security monitoring and threat analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={threatData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Line 
                        type="monotone" 
                        dataKey="blocked" 
                        stroke="#ef4444" 
                        strokeWidth={2}
                        dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="scanned" 
                        stroke="#06b6d4" 
                        strokeWidth={2}
                        dot={{ fill: '#06b6d4', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                  Vulnerability Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={vulnerabilityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {vulnerabilityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {vulnerabilityData.map((item) => (
                    <div key={item.severity} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-muted-foreground">{item.severity}</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="threats" className="space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Threat Detection Log
                </CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search events..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64 bg-surface-elevated border-border"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardDescription>Real-time security events and threat analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-auto">
                {securityEvents.map((event, index) => {
                  const EventIcon = getEventIcon(event.type);
                  return (
                    <div key={index} className="flex items-start gap-3 p-4 bg-surface-elevated rounded-lg hover:bg-surface-hover transition-colors">
                      <EventIcon className={`w-5 h-5 mt-0.5 ${getSeverityColor(event.severity)}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={`
                            ${event.severity === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                              event.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                              'bg-green-500/20 text-green-400 border-green-500/30'}
                          `}>
                            {event.severity.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{event.time}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs font-mono text-muted-foreground">{event.source}</span>
                        </div>
                        <p className="text-sm text-foreground">{event.event}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Active User Sessions
                </CardTitle>
                <CardDescription>Currently logged in users and their activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeUsers.map((user) => (
                    <div key={user.user} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                          <Fingerprint className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{user.user}</p>
                          <p className="text-xs text-muted-foreground">{user.role} • {user.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">{user.lastActive}</p>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                          {user.sessions} session{user.sessions > 1 ? 's' : ''}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="w-5 h-5 text-primary" />
                  Permission Matrix
                </CardTitle>
                <CardDescription>Role-based access control configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-4 gap-2 text-xs font-medium text-muted-foreground border-b border-border pb-2">
                    <span>Resource</span>
                    <span className="text-center">Read</span>
                    <span className="text-center">Write</span>
                    <span className="text-center">Admin</span>
                  </div>
                  {permissions.map((perm) => (
                    <div key={perm.resource} className="grid grid-cols-4 gap-2 items-center py-2">
                      <span className="text-sm text-foreground">{perm.resource}</span>
                      <div className="flex justify-center">
                        {perm.read ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                      <div className="flex justify-center">
                        {perm.write ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                      <div className="flex justify-center">
                        {perm.admin ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  Compliance Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { standard: 'GDPR Compliance', status: 'compliant', score: '98%' },
                  { standard: 'ISO 27001', status: 'compliant', score: '95%' },
                  { standard: 'SOC 2 Type II', status: 'in-progress', score: '87%' },
                  { standard: 'HIPAA', status: 'compliant', score: '92%' },
                ].map((item) => (
                  <div key={item.standard} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className={`w-5 h-5 ${
                        item.status === 'compliant' ? 'text-green-400' : 'text-yellow-400'
                      }`} />
                      <span className="font-medium text-foreground">{item.standard}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-foreground">{item.score}</span>
                      <Badge className={`ml-2 ${
                        item.status === 'compliant' 
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      }`}>
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  Data Protection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { item: 'Data Encryption', status: 'AES-256', health: 'excellent' },
                    { item: 'Backup Schedule', status: 'Daily', health: 'good' },
                    { item: 'Data Retention', status: '7 Years', health: 'good' },
                    { item: 'Access Logs', status: 'Enabled', health: 'excellent' },
                  ].map((item) => (
                    <div key={item.item} className="flex items-center justify-between">
                      <span className="text-sm text-foreground">{item.item}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{item.status}</span>
                        <div className={`w-2 h-2 rounded-full ${
                          item.health === 'excellent' ? 'bg-green-400' : 'bg-blue-400'
                        }`} />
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