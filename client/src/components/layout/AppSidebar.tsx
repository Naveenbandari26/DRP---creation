import { NavLink, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from '@/components/ui/sidebar';
import { useAuthStore } from '@/stores/authStore';
import { getNavigationForRole } from '@/lib/navigation';
import { FileText } from 'lucide-react';

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  
  const navigation = getNavigationForRole(user?.role);
  const isCollapsed = state === 'collapsed';

  return (
    <Sidebar collapsible="icon" className={isCollapsed ? 'w-14' : 'w-60'}>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">
                DPR Builder
              </span>
              <span className="text-xs text-muted-foreground">
                {user?.role?.toUpperCase()}
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((section) => (
          <SidebarGroup key={section.href}>
            {!isCollapsed && section.children && (
              <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {!section.children ? (
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={location.pathname === section.href}>
                      <NavLink to={section.href}>
                        <section.icon className="h-4 w-4" />
                        {!isCollapsed && <span>{section.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ) : (
                  <>
                    {!isCollapsed && (
                      <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={location.pathname === section.href}>
                          <NavLink to={section.href}>
                            <section.icon className="h-4 w-4" />
                            <span>{section.title}</span>
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )}
                    {section.children.map((child) => (
                      <SidebarMenuItem key={child.href}>
                        <SidebarMenuButton asChild isActive={location.pathname === child.href}>
                          <NavLink to={child.href}>
                            <child.icon className="h-4 w-4" />
                            {!isCollapsed && <span>{child.title}</span>}
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
