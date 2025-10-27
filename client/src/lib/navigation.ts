import { UserRole } from './rbac';
import {
  LayoutDashboard,
  FileText,
  Layout,
  Settings,
  HelpCircle,
  Users,
  ClipboardCheck,
  Shield,
  FolderKanban,
  Database,
  Book,
  Flag,
  UserCog,
  FileBarChart,
  Link,
  Cog,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: any;
  roles?: UserRole[];
  children?: NavItem[];
}

export const navigationConfig: NavItem[] = [
  // Common navigation
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Projects',
    href: '/projects',
    icon: FolderKanban,
    roles: ['entrepreneur', 'cluster_spv'],
  },
  {
    title: 'Templates',
    href: '/templates',
    icon: Layout,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
  },
  {
    title: 'Help',
    href: '/help',
    icon: HelpCircle,
  },
  
  // Reviewer navigation
  {
    title: 'Reviewer',
    href: '/reviewer',
    icon: ClipboardCheck,
    roles: ['reviewer', 'admin'],
    children: [
      {
        title: 'Assignments',
        href: '/reviewer/assignments',
        icon: ClipboardCheck,
      },
    ],
  },
  
  // Admin navigation
  {
    title: 'Admin',
    href: '/admin',
    icon: Shield,
    roles: ['admin'],
    children: [
      {
        title: 'Templates',
        href: '/admin/templates',
        icon: Layout,
      },
      {
        title: 'Rules',
        href: '/admin/rules',
        icon: Database,
      },
      {
        title: 'Glossary',
        href: '/admin/glossary',
        icon: Book,
      },
      {
        title: 'Feature Flags',
        href: '/admin/feature-flags',
        icon: Flag,
      },
      {
        title: 'Users',
        href: '/admin/users',
        icon: UserCog,
      },
      {
        title: 'Audit Logs',
        href: '/admin/audit-logs',
        icon: FileBarChart,
      },
      {
        title: 'Integrations',
        href: '/admin/integrations',
        icon: Link,
      },
      {
        title: 'System',
        href: '/admin/system',
        icon: Cog,
      },
    ],
  },
];

// Filter navigation based on user role
export function getNavigationForRole(role?: UserRole): NavItem[] {
  if (!role) return [];
  
  return navigationConfig.filter(item => {
    if (!item.roles) return true; // Common items
    return item.roles.includes(role);
  }).map(item => ({
    ...item,
    children: item.children?.filter(child => 
      !child.roles || child.roles.includes(role)
    ),
  }));
}
