import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Rocket,
  Monitor,
  Smartphone,
  Users,
  Code,
  TrendingUp,
  Settings,
  Activity,
  Shield,
  Database,
  Terminal,
  Globe,
  Zap,
  Bot,
  User
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Dashboard Overview", url: "/", icon: BarChart3 },
  { title: "Project Management", url: "/projects", icon: Rocket },
  { title: "Website Builder", url: "/website-builder", icon: Monitor },
  { title: "Mobile Showcase", url: "/mobile-showcase", icon: Smartphone },
  { title: "API Testing Lab", url: "/api-testing", icon: Database },
  { title: "Code Editor", url: "/code-editor", icon: Code },
  { title: "Client Portfolio", url: "/portfolio", icon: Users },
  { title: "Business Intelligence", url: "/analytics", icon: TrendingUp },
  { title: "Development Tools", url: "/dev-tools", icon: Terminal },
  { title: "Performance Monitor", url: "/performance", icon: Activity },
  { title: "Security Center", url: "/security", icon: Shield },
  { title: "Team Collaboration", url: "/collaboration", icon: Globe },
  { title: "AI Assistant", url: "/ai-assistant", icon: Bot },
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-gradient-primary text-primary-foreground shadow-glow" 
      : "hover:bg-surface-hover transition-all duration-300";

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} bg-gradient-secondary border-r border-border/50 transition-all duration-300`}
      collapsible="icon"
    >
      <SidebarContent className="bg-gradient-secondary">
        {/* Header */}
        <div className="p-4 border-b border-border/20">
          <div className="flex items-center justify-center">
            <img 
              src="/logoimage.svg" 
              alt="Logo" 
              className={`${collapsed ? 'w-8 h-8' : 'w-32 h-auto'} transition-all duration-300`}
            />
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-primary-foreground/80 font-semibold">
            {!collapsed && "Navigation"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:shadow-elegant">
                    <NavLink 
                      to={item.url} 
                      end 
                      className={({ isActive }) => 
                        `flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${getNavCls({ isActive })}`
                      }
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!collapsed && (
                        <span className="font-medium truncate">{item.title}</span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Footer */}
        {!collapsed && (
          <div className="mt-auto p-4 border-t border-border/20">
            <div className="text-center">
              <p className="text-xs text-primary-foreground/60">
                © 2024 ItJetApp.net
              </p>
              <p className="text-xs text-primary-foreground/60">
                Premium Development
              </p>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}