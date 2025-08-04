import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Users, 
  Rocket, 
  Globe, 
  Smartphone, 
  Code,
  Calendar,
  DollarSign,
  Activity,
  Target
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

const projectData = [
  { month: 'Jan', completed: 12, revenue: 45000 },
  { month: 'Feb', completed: 18, revenue: 68000 },
  { month: 'Mar', completed: 15, revenue: 52000 },
  { month: 'Apr', completed: 22, revenue: 78000 },
  { month: 'May', completed: 28, revenue: 94000 },
  { month: 'Jun', completed: 35, revenue: 125000 },
];

const clientSatisfaction = [
  { category: 'Mobile Apps', satisfaction: 98 },
  { category: 'Web Development', satisfaction: 96 },
  { category: 'UI/UX Design', satisfaction: 97 },
  { category: 'API Integration', satisfaction: 95 },
];

export function OverviewDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Welcome to ItJetApp.net's Enterprise Development Dashboard
        </p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Rocket className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
            <Progress value={75} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$2.4M</div>
            <p className="text-xs text-muted-foreground">
              +23% from last quarter
            </p>
            <Progress value={85} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Client Satisfaction</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.8%</div>
            <p className="text-xs text-muted-foreground">
              Consistently high ratings
            </p>
            <Progress value={97} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Productivity</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142%</div>
            <p className="text-xs text-muted-foreground">
              Above industry average
            </p>
            <Progress value={88} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="hover:shadow-elegant transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Revenue & Project Completion
            </CardTitle>
            <CardDescription>
              Monthly project delivery and revenue trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'revenue' ? `$${value.toLocaleString()}` : value,
                    name === 'revenue' ? 'Revenue' : 'Projects Completed'
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.2}
                />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="hsl(var(--primary-glow))"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Client Satisfaction by Service */}
        <Card className="hover:shadow-elegant transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Client Satisfaction by Service
            </CardTitle>
            <CardDescription>
              Performance across our core services
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={clientSatisfaction}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="category" />
                <YAxis domain={[90, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, 'Satisfaction']} />
                <Bar
                  dataKey="satisfaction"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Services Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Web Development
            </CardTitle>
            <CardDescription>Custom web solutions & platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Projects</span>
              <Badge variant="secondary">28</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Avg. Delivery Time</span>
              <Badge className="bg-gradient-primary">4.2 weeks</Badge>
            </div>
            <Button className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
              View Web Projects
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" />
              Mobile Apps
            </CardTitle>
            <CardDescription>iOS & Android applications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Projects</span>
              <Badge variant="secondary">19</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Avg. Delivery Time</span>
              <Badge className="bg-gradient-primary">6.1 weeks</Badge>
            </div>
            <Button className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
              View Mobile Projects
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5 text-primary" />
              API Integration
            </CardTitle>
            <CardDescription>Backend & system integrations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Projects</span>
              <Badge variant="secondary">12</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Avg. Delivery Time</span>
              <Badge className="bg-gradient-primary">2.8 weeks</Badge>
            </div>
            <Button className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
              View API Projects
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="hover:shadow-elegant transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Recent Development Activity
          </CardTitle>
          <CardDescription>
            Latest updates from our development teams
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { project: "E-commerce Platform", status: "Deployed", time: "2 hours ago", type: "web" },
              { project: "Healthcare Mobile App", status: "In QA", time: "4 hours ago", type: "mobile" },
              { project: "Restaurant Management API", status: "Development", time: "6 hours ago", type: "api" },
              { project: "Education Portal", status: "Design Review", time: "1 day ago", type: "web" },
              { project: "Logistics Tracking App", status: "Client Approval", time: "2 days ago", type: "mobile" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                    {activity.type === 'web' && <Globe className="w-4 h-4 text-primary-foreground" />}
                    {activity.type === 'mobile' && <Smartphone className="w-4 h-4 text-primary-foreground" />}
                    {activity.type === 'api' && <Code className="w-4 h-4 text-primary-foreground" />}
                  </div>
                  <div>
                    <p className="font-medium">{activity.project}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <Badge 
                  variant={activity.status === 'Deployed' ? 'default' : 'secondary'}
                  className={activity.status === 'Deployed' ? 'bg-gradient-primary' : ''}
                >
                  {activity.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}