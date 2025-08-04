import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Database,
  Send,
  Copy,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  Lock,
  Key,
  Code,
  Eye,
  Settings
} from "lucide-react";

interface APIRequest {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  status: number;
  responseTime: number;
  timestamp: string;
}

const mockRequests: APIRequest[] = [
  { id: '1', method: 'GET', url: '/api/users', status: 200, responseTime: 145, timestamp: '2024-01-20 10:30:15' },
  { id: '2', method: 'POST', url: '/api/auth/login', status: 200, responseTime: 320, timestamp: '2024-01-20 10:29:45' },
  { id: '3', method: 'GET', url: '/api/projects', status: 404, responseTime: 89, timestamp: '2024-01-20 10:28:30' },
  { id: '4', method: 'PUT', url: '/api/users/123', status: 200, responseTime: 256, timestamp: '2024-01-20 10:27:12' },
];

export function APITestingLab() {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('GET');
  const [url, setUrl] = useState('https://api.itjetapp.net/v1/');
  const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json",\n  "Authorization": "Bearer token"\n}');
  const [body, setBody] = useState('{\n  "name": "Test User",\n  "email": "test@example.com"\n}');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState<APIRequest[]>(mockRequests);

  const sendRequest = async () => {
    setLoading(true);
    
    // Simulate API request
    setTimeout(() => {
      const mockResponse = {
        status: 200,
        data: {
          success: true,
          message: "Request successful",
          data: {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            method: method,
            url: url
          }
        },
        headers: {
          'content-type': 'application/json',
          'x-response-time': '123ms'
        }
      };
      
      setResponse(JSON.stringify(mockResponse, null, 2));
      
      const newRequest: APIRequest = {
        id: Math.random().toString(36).substr(2, 9),
        method,
        url: url.split('/').pop() || url,
        status: 200,
        responseTime: Math.floor(Math.random() * 300) + 50,
        timestamp: new Date().toLocaleString()
      };
      
      setRequests(prev => [newRequest, ...prev.slice(0, 9)]);
      setLoading(false);
    }, 1000);
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-400';
    if (status >= 400 && status < 500) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'POST': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'PUT': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'DELETE': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">API Testing Lab</h1>
        <p className="text-muted-foreground">
          Professional API testing and development environment with real-time monitoring
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Request Builder */}
        <div className="xl:col-span-2 space-y-6">
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Request Builder
              </CardTitle>
              <CardDescription>
                Build and test API requests with advanced features
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {/* Method and URL */}
              <div className="flex gap-2">
                <select 
                  value={method} 
                  onChange={(e) => setMethod(e.target.value as any)}
                  className="px-3 py-2 bg-surface-elevated border border-border rounded-md text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter API endpoint URL"
                  className="flex-1 bg-surface-elevated border-border"
                />
                <Button 
                  onClick={sendRequest} 
                  disabled={loading}
                  className="bg-gradient-primary hover:shadow-glow"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Send
                </Button>
              </div>

              {/* Headers */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Headers
                </label>
                <Textarea
                  value={headers}
                  onChange={(e) => setHeaders(e.target.value)}
                  placeholder="Request headers (JSON format)"
                  className="bg-surface-elevated border-border font-mono text-sm"
                  rows={4}
                />
              </div>

              {/* Body */}
              {(method === 'POST' || method === 'PUT') && (
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    Request Body
                  </label>
                  <Textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Request body (JSON format)"
                    className="bg-surface-elevated border-border font-mono text-sm"
                    rows={6}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Response */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  Response
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {response ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      200 OK
                    </Badge>
                    <span className="text-muted-foreground">Response time: 123ms</span>
                  </div>
                  <pre className="bg-surface-elevated border border-border rounded-lg p-4 text-sm overflow-auto max-h-96 text-foreground">
                    {response}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Database className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Send a request to see the response here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Request History & Environment */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg">API Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-surface-elevated rounded-lg">
                  <div className="text-2xl font-bold text-green-400">98.7%</div>
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                </div>
                <div className="text-center p-3 bg-surface-elevated rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">145ms</div>
                  <div className="text-xs text-muted-foreground">Avg Response</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-surface-elevated rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">2.4K</div>
                  <div className="text-xs text-muted-foreground">Total Requests</div>
                </div>
                <div className="text-center p-3 bg-surface-elevated rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">12</div>
                  <div className="text-xs text-muted-foreground">Endpoints</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Request History */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Request History
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3 max-h-96 overflow-auto">
                {requests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg hover:bg-surface-hover transition-colors">
                    <div className="flex items-center gap-3">
                      <Badge className={`text-xs border ${getMethodColor(request.method)}`}>
                        {request.method}
                      </Badge>
                      <div>
                        <p className="text-sm font-medium text-foreground">{request.url}</p>
                        <p className="text-xs text-muted-foreground">{request.timestamp}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${getStatusColor(request.status)}`}>
                        {request.status}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {request.responseTime}ms
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Environment Settings */}
          <Card className="bg-gradient-surface border-border/50 shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Environment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Base URL</label>
                <Input 
                  value="https://api.itjetapp.net/v1" 
                  className="bg-surface-elevated border-border text-sm"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">API Key</label>
                <div className="flex gap-2">
                  <Input 
                    type="password" 
                    value="sk-**********************" 
                    className="bg-surface-elevated border-border text-sm"
                    readOnly
                  />
                  <Button variant="outline" size="sm">
                    <Lock className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <Button className="w-full bg-gradient-primary hover:shadow-glow">
                <Globe className="w-4 h-4 mr-2" />
                Test Connection
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}