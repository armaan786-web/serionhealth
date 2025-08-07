import { NavLink, useLocation } from "react-router-dom";
import { 
  FileText, 
  Users, 
  TrendingUp, 
  Shield, 
  Settings, 
  Calculator,
  ClipboardCheck,
  UserCheck,
  DollarSign,
  AlertTriangle,
  Phone,
  BookOpen,
  Award,
  Building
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
  { title: "Home", url: "/", icon: FileText },
  { title: "About Us", url: "/about-us", icon: Users },
  { title: "Our Services", url: "/services", icon: UserCheck },
  { title: "Facilities We Serve", url: "/facilities-we-serve", icon: Building },
  { title: "Case Studies", url: "/case-studies", icon: TrendingUp },
  { title: "Insights", url: "/insights", icon: BookOpen },
  { title: "Resources", url: "/resources", icon: BookOpen },
  { title: "Contact", url: "/contact", icon: Phone },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-primary/10 text-primary font-medium border-r-2 border-primary" 
      : "hover:bg-muted/50 text-foreground";

  return (
    <Sidebar
      className={collapsed ? "w-14" : "w-64"}
      collapsible="icon"
    >
      <SidebarContent>
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-hero rounded-lg flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <div>
                <h2 className="font-bold text-primary">Serion Health</h2>
                <p className="text-xs text-muted-foreground">Your Trusted On Site Physician Partner</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <div className="mt-auto p-4 border-t">
            <div className="bg-gradient-trust rounded-lg p-3">
              <p className="text-xs font-medium text-foreground">Quick Assessment</p>
              <p className="text-xs text-muted-foreground mb-2">
                Get your free facility assessment in 15 minutes
              </p>
              <button 
                className="w-full bg-primary text-primary-foreground text-xs py-1.5 rounded-md hover:bg-primary/90 transition-colors"
                onClick={() => window.location.href = '/contact'}
              >
                Schedule Now
              </button>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}