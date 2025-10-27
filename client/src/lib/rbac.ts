export type UserRole = 'entrepreneur' | 'cluster_spv' | 'reviewer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  language: 'en' | 'te';
  udyamId?: string;
}

export type Action = 
  | 'create:project'
  | 'read:project'
  | 'update:project'
  | 'delete:project'
  | 'manage:members'
  | 'review:project'
  | 'approve:project'
  | 'manage:templates'
  | 'manage:rules'
  | 'manage:users'
  | 'view:admin'
  | 'view:audit_logs';

export type Resource = 'project' | 'template' | 'member' | 'review' | 'admin' | 'user';

// RBAC permission matrix
const permissions: Record<UserRole, Action[]> = {
  entrepreneur: [
    'create:project',
    'read:project',
    'update:project',
    'delete:project',
  ],
  cluster_spv: [
    'create:project',
    'read:project',
    'update:project',
    'delete:project',
    'manage:members',
  ],
  reviewer: [
    'read:project',
    'review:project',
    'approve:project',
  ],
  admin: [
    'create:project',
    'read:project',
    'update:project',
    'delete:project',
    'manage:members',
    'review:project',
    'approve:project',
    'manage:templates',
    'manage:rules',
    'manage:users',
    'view:admin',
    'view:audit_logs',
  ],
};

// Check if user can perform action
export function can(user: User | null, action: Action, context?: any): boolean {
  if (!user) return false;
  
  const userPermissions = permissions[user.role];
  return userPermissions.includes(action);
}

// Check if user has any of the specified roles
export function hasRole(user: User | null, roles: UserRole[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}

// Check if user owns the resource
export function owns(user: User | null, resourceOwnerId: string): boolean {
  if (!user) return false;
  return user.id === resourceOwnerId;
}

// Combined permission check
export function authorize(
  user: User | null,
  action: Action,
  resource?: { ownerId?: string }
): boolean {
  if (!can(user, action)) return false;
  
  // For actions that might require ownership, check ownership
  if (resource?.ownerId && ['update:project', 'delete:project'].includes(action)) {
    return owns(user, resource.ownerId) || hasRole(user, ['admin']);
  }
  
  return true;
}
