import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone,
  Play,
  Download,
  Heart,
  Star,
  Users,
  Calendar,
  ShoppingBag,
  Camera,
  MessageCircle,
  Map,
  Bell,
  Search,
  Home,
  User,
  Settings,
  ArrowLeft,
  Menu,
  MoreVertical
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileApp {
  id: string;
  name: string;
  category: string;
  description: string;
  screens: string[];
  features: string[];
  downloads: string;
  rating: number;
  color: string;
  icon: any;
}

const mobileApps: MobileApp[] = [
  {
    id: '1',
    name: 'HealthTracker Pro',
    category: 'Healthcare',
    description: 'Complete health monitoring and wellness app with AI-powered insights',
    screens: ['Dashboard', 'Vitals', 'Reports', 'Goals'],
    features: ['Real-time monitoring', 'AI insights', 'Doctor sync', 'Progress tracking'],
    downloads: '50K+',
    rating: 4.8,
    color: 'from-green-400 to-emerald-600',
    icon: Heart
  },
  {
    id: '2',
    name: 'ShopSmart',
    category: 'E-commerce',
    description: 'Next-generation shopping app with AR try-on and smart recommendations',
    screens: ['Home', 'Products', 'AR Try-on', 'Cart'],
    features: ['AR try-on', 'Smart search', 'Price alerts', 'Social shopping'],
    downloads: '100K+',
    rating: 4.9,
    color: 'from-purple-400 to-pink-600',
    icon: ShoppingBag
  },
  {
    id: '3',
    name: 'EduLearn',
    category: 'Education',
    description: 'Interactive learning platform with gamified courses and progress tracking',
    screens: ['Courses', 'Progress', 'Quiz', 'Achievements'],
    features: ['Interactive courses', 'Progress tracking', 'Gamification', 'Offline mode'],
    downloads: '75K+',
    rating: 4.7,
    color: 'from-blue-400 to-indigo-600',
    icon: Calendar
  }
];

const mockScreens = {
  'HealthTracker Pro': {
    Dashboard: { 
      bg: 'from-green-50 to-emerald-50',
      content: [
        { type: 'header', text: 'Health Dashboard', icon: Heart },
        { type: 'metric', label: 'Heart Rate', value: '72 BPM', color: 'text-green-600' },
        { type: 'metric', label: 'Steps Today', value: '8,427', color: 'text-blue-600' },
        { type: 'metric', label: 'Sleep Quality', value: '89%', color: 'text-purple-600' },
        { type: 'chart', label: 'Weekly Progress' }
      ]
    },
    Vitals: {
      bg: 'from-blue-50 to-cyan-50',
      content: [
        { type: 'header', text: 'Vital Signs', icon: Heart },
        { type: 'vital', label: 'Blood Pressure', value: '120/80 mmHg' },
        { type: 'vital', label: 'Temperature', value: '98.6°F' },
        { type: 'vital', label: 'Oxygen Level', value: '98%' },
        { type: 'button', text: 'Record New Reading' }
      ]
    }
  },
  'ShopSmart': {
    Home: {
      bg: 'from-purple-50 to-pink-50',
      content: [
        { type: 'header', text: 'ShopSmart', icon: ShoppingBag },
        { type: 'search', placeholder: 'Search products...' },
        { type: 'category', text: 'Electronics' },
        { type: 'category', text: 'Fashion' },
        { type: 'category', text: 'Home & Garden' },
        { type: 'product', name: 'Wireless Headphones', price: '$199' }
      ]
    },
    Products: {
      bg: 'from-indigo-50 to-purple-50',
      content: [
        { type: 'header', text: 'Products', icon: Search },
        { type: 'filter', text: 'Filters: Electronics' },
        { type: 'product', name: 'Smart Watch', price: '$299', rating: 4.5 },
        { type: 'product', name: 'Tablet Pro', price: '$599', rating: 4.8 },
        { type: 'product', name: 'Gaming Mouse', price: '$79', rating: 4.3 }
      ]
    }
  },
  'EduLearn': {
    Courses: {
      bg: 'from-blue-50 to-indigo-50',
      content: [
        { type: 'header', text: 'My Courses', icon: Calendar },
        { type: 'course', name: 'JavaScript Fundamentals', progress: 75 },
        { type: 'course', name: 'React Development', progress: 45 },
        { type: 'course', name: 'Node.js Backend', progress: 20 },
        { type: 'achievement', text: '🏆 Quiz Master Badge Earned!' }
      ]
    },
    Progress: {
      bg: 'from-green-50 to-blue-50',
      content: [
        { type: 'header', text: 'Learning Progress', icon: Star },
        { type: 'stat', label: 'Total Hours', value: '127h' },
        { type: 'stat', label: 'Courses Completed', value: '12' },
        { type: 'stat', label: 'Current Streak', value: '15 days' },
        { type: 'chart', label: 'Weekly Activity' }
      ]
    }
  }
};

export function MobileShowcase() {
  const [selectedApp, setSelectedApp] = useState<MobileApp>(mobileApps[0]);
  const [selectedScreen, setSelectedScreen] = useState<string>('Dashboard');

  const renderMockScreen = (appName: string, screenName: string) => {
    const screenData = mockScreens[appName as keyof typeof mockScreens]?.[screenName as keyof any];
    if (!screenData) return null;

    return (
      <div className={`w-full h-full bg-gradient-to-br ${screenData.bg} p-4 flex flex-col`}>
        {screenData.content.map((item: any, index: number) => {
          switch (item.type) {
            case 'header':
              return (
                <div key={index} className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">{item.text}</h2>
                  </div>
                  <Bell className="w-5 h-5 text-gray-600" />
                </div>
              );
            case 'metric':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className={`text-lg font-bold ${item.color}`}>{item.value}</span>
                  </div>
                </div>
              );
            case 'search':
              return (
                <div key={index} className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={item.placeholder}
                    className="w-full pl-10 pr-4 py-2 bg-white rounded-lg text-sm"
                    readOnly
                  />
                </div>
              );
            case 'category':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-2 shadow-sm">
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              );
            case 'product':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-2 shadow-sm flex justify-between items-center">
                  <div>
                    <p className="font-medium text-sm text-gray-800">{item.name}</p>
                    {item.rating && (
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-600">{item.rating}</span>
                      </div>
                    )}
                  </div>
                  <span className="text-sm font-bold text-primary">{item.price}</span>
                </div>
              );
            case 'course':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-800">{item.name}</span>
                    <span className="text-xs text-gray-600">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-indigo-600 h-2 rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              );
            case 'stat':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-3 shadow-sm text-center">
                  <p className="text-xs text-gray-600">{item.label}</p>
                  <p className="text-lg font-bold text-primary">{item.value}</p>
                </div>
              );
            case 'chart':
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                  <p className="text-sm font-medium text-gray-800 mb-2">{item.label}</p>
                  <div className="h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded flex items-end justify-around p-2">
                    {[40, 60, 45, 80, 55, 70, 65].map((height, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-t from-blue-400 to-purple-500 rounded-sm w-3"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              );
            default:
              return (
                <div key={index} className="bg-white rounded-lg p-3 mb-2 shadow-sm">
                  <span className="text-sm text-gray-700">{item.text}</span>
                </div>
              );
          }
        })}
        
        {/* Bottom Navigation */}
        <div className="mt-auto bg-white rounded-full p-2 flex justify-around shadow-lg">
          <Home className="w-5 h-5 text-primary" />
          <Search className="w-5 h-5 text-gray-400" />
          <User className="w-5 h-5 text-gray-400" />
          <Settings className="w-5 h-5 text-gray-400" />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Mobile App Showcase</h1>
        <p className="text-muted-foreground">
          Interactive demos of our premium mobile applications across different industries
        </p>
      </div>

      {/* App Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mobileApps.map((app) => (
          <Card 
            key={app.id}
            className={cn(
              "cursor-pointer transition-all duration-300 hover:shadow-elegant",
              selectedApp.id === app.id ? "ring-2 ring-primary shadow-glow" : ""
            )}
            onClick={() => {
              setSelectedApp(app);
              setSelectedScreen(app.screens[0]);
            }}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${app.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <app.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{app.name}</CardTitle>
                  <CardDescription className="text-sm">{app.category}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{app.description}</p>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{app.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-4 h-4 text-muted-foreground" />
                  <span>{app.downloads}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {app.features.slice(0, 2).map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* App Demo Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mobile Preview */}
        <div className="lg:col-span-1">
          <Card className="hover:shadow-elegant transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-primary" />
                {selectedApp.name} Demo
              </CardTitle>
              <CardDescription>
                Interactive mobile app preview
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-64 h-[500px] bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-black rounded-[2rem] p-1">
                    {/* Screen */}
                    <div className="w-full h-full bg-white rounded-[1.5rem] overflow-hidden relative">
                      {/* Status Bar */}
                      <div className="absolute top-0 left-0 right-0 h-8 bg-black rounded-t-[1.5rem] flex items-center justify-between px-6 text-white text-xs">
                        <span>9:41</span>
                        <div className="flex gap-1">
                          <div className="w-4 h-2 bg-white rounded-sm"></div>
                          <div className="w-4 h-2 bg-white rounded-sm"></div>
                          <div className="w-4 h-2 bg-white rounded-sm"></div>
                        </div>
                      </div>
                      
                      {/* App Content */}
                      <div className="pt-8 h-full">
                        {renderMockScreen(selectedApp.name, selectedScreen)}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* App Details & Controls */}
        <div className="lg:col-span-2 space-y-6">
          {/* Screen Navigation */}
          <Card className="hover:shadow-elegant transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle>App Screens</CardTitle>
              <CardDescription>
                Navigate through different screens of {selectedApp.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {selectedApp.screens.map((screen) => (
                  <Button
                    key={screen}
                    variant={selectedScreen === screen ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedScreen(screen)}
                    className={selectedScreen === screen ? 'bg-gradient-primary' : ''}
                  >
                    {screen}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* App Features */}
          <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5 text-primary" />
                Key Features
              </CardTitle>
              <CardDescription>
                Advanced capabilities that set our apps apart
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedApp.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                    <div className={`w-8 h-8 bg-gradient-to-br ${selectedApp.color} rounded-lg flex items-center justify-center`}>
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* App Statistics */}
          <Card className="hover:shadow-elegant transition-all duration-300 bg-gradient-surface">
            <CardHeader className="pb-4">
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>
                Real-world app performance and user engagement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary">{selectedApp.downloads}</div>
                  <div className="text-sm text-muted-foreground">Downloads</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary">{selectedApp.rating}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary">2.1s</div>
                  <div className="text-sm text-muted-foreground">Load Time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="hover:shadow-elegant transition-all duration-300">
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold">Ready to Build Your App?</h3>
                <p className="text-muted-foreground">
                  Let's create a custom mobile solution that exceeds your expectations
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button className="bg-gradient-primary hover:shadow-glow">
                    Start Your Project
                  </Button>
                  <Button variant="outline">
                    View More Demos
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}