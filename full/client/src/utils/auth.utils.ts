import type { User, UserRole } from '../types/user.types';

// Check if user has a specific role
export const hasRole = (user: User | null, role: UserRole): boolean => {
  if (!user) return false;
  return user.role === role;
};

// Check if user has any of the specified roles
export const hasAnyRole = (user: User | null, roles: UserRole[]): boolean => {
  if (!user) return false;
  return roles.includes(user.role);
};

// Check if user is admin (admin or super_admin)
export const isAdmin = (user: User | null): boolean => {
  return hasAnyRole(user, ['admin', 'super_admin']);
};

// Check if user is super admin
export const isSuperAdmin = (user: User | null): boolean => {
  return hasRole(user, 'super_admin');
};

// Check if user is client
export const isClient = (user: User | null): boolean => {
  return hasRole(user, 'client');
};

// Get user role display name
export const getRoleDisplayName = (role: UserRole): string => {
  switch (role) {
    case 'client':
      return 'Client';
    case 'admin':
      return 'Administrator';
    case 'super_admin':
      return 'Super Administrator';
    default:
      return 'Unknown';
  }
};

// Get available roles for role assignment (excludes super_admin)
export const getAssignableRoles = (): { value: UserRole; label: string }[] => {
  return [
    { value: 'client', label: 'Client' },
    { value: 'admin', label: 'Administrator' }
  ];
};
