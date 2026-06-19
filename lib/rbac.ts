// Role-Based Access Control (RBAC) & Policy-Based Access Control (PBAC)
// Enforced at the dashboard layout level for InnovaSci AI Labs

export type Division = 'System' | 'Executive' | 'Research' | 'Developers' | 'HR' | 'Finance' | 'Learning';

export type Role = 
  | 'System Administrator'
  | 'CEO'
  | 'CTO'
  | 'CPO'
  | 'COO'
  | 'Research Director'
  | 'Research Scientist'
  | 'PM'
  | 'Architect'
  | 'FE Engineer'
  | 'BE Engineer'
  | 'DB Engineer'
  | 'DevOps'
  | 'QA'
  | 'Writer'
  | 'HR Manager'
  | 'HR Director'
  | 'Finance Manager'
  | 'Accountant'
  | 'CFO'
  | 'Learning Manager'
  | 'Academic Director'
  | 'LMS Admin';

export interface UserPermissions {
  canAccessAdmin: boolean;
  canAccessExecutive: boolean;
  canAccessResearch: boolean;
  canAccessDevelopers: boolean;
  canAccessHR: boolean;
  canAccessFinance: boolean;
  canAccessLearning: boolean;
  canManageUsers: boolean;
  canManageProducts: boolean;
  canViewAllDashboards: boolean;
}

// Division to Dashboard mapping
export const divisionDashboardMap: Record<Division, string> = {
  'System': '/admin',
  'Executive': '/executive',
  'Research': '/research',
  'Developers': '/developers',
  'HR': '/hr',
  'Finance': '/finance',
  'Learning': '/learning',
};

// Role to Division mapping
export const roleDivisionMap: Record<Role, Division> = {
  'System Administrator': 'System',
  'CEO': 'Executive',
  'CTO': 'Executive',
  'CPO': 'Executive',
  'COO': 'Executive',
  'Research Director': 'Research',
  'Research Scientist': 'Research',
  'PM': 'Developers',
  'Architect': 'Developers',
  'FE Engineer': 'Developers',
  'BE Engineer': 'Developers',
  'DB Engineer': 'Developers',
  'DevOps': 'Developers',
  'QA': 'Developers',
  'Writer': 'Developers',
  'HR Manager': 'HR',
  'HR Director': 'HR',
  'Finance Manager': 'Finance',
  'Accountant': 'Finance',
  'CFO': 'Finance',
  'Learning Manager': 'Learning',
  'Academic Director': 'Learning',
  'LMS Admin': 'Learning',
};

// Get user's dashboard access route based on their role
export function getDashboardRoute(role: Role): string {
  const division = roleDivisionMap[role];
  return divisionDashboardMap[division];
}

// Get all roles for a specific division
export function getRolesByDivision(division: Division): Role[] {
  return Object.entries(roleDivisionMap)
    .filter(([, d]) => d === division)
    .map(([role]) => role as Role);
}

// Check if user has access to a specific dashboard
export function canAccessDashboard(role: Role, dashboard: Division): boolean {
  // System Administrator has unrestricted access to all dashboards
  if (role === 'System Administrator') return true;
  
  return roleDivisionMap[role] === dashboard;
}

// Get comprehensive permissions for a role
export function getPermissions(role: Role): UserPermissions {
  // System Administrator has all permissions
  if (role === 'System Administrator') {
    return {
      canAccessAdmin: true,
      canAccessExecutive: true,
      canAccessResearch: true,
      canAccessDevelopers: true,
      canAccessHR: true,
      canAccessFinance: true,
      canAccessLearning: true,
      canManageUsers: true,
      canManageProducts: true,
      canViewAllDashboards: true,
    };
  }

  const division = roleDivisionMap[role];

  return {
    canAccessAdmin: false,
    canAccessExecutive: division === 'Executive',
    canAccessResearch: division === 'Research',
    canAccessDevelopers: division === 'Developers',
    canAccessHR: division === 'HR',
    canAccessFinance: division === 'Finance',
    canAccessLearning: division === 'Learning',
    canManageUsers: false,
    canManageProducts: ['Executive', 'Developers', 'Research'].includes(division),
    canViewAllDashboards: false,
  };
}

// Validate if a role exists
export function isValidRole(role: string): role is Role {
  return role in roleDivisionMap;
}

// Get all divisions
export function getAllDivisions(): Division[] {
  return ['System', 'Executive', 'Research', 'Developers', 'HR', 'Finance', 'Learning'];
}

// Get division display name
export function getDivisionDisplayName(division: Division): string {
  const displayNames: Record<Division, string> = {
    'System': 'System Administration',
    'Executive': 'Executive Leadership',
    'Research': 'Research & Development',
    'Developers': 'Engineering & Development',
    'HR': 'Human Resources',
    'Finance': 'Finance & Accounting',
    'Learning': 'Learning & Development',
  };
  return displayNames[division];
}

// Check if user can edit a product
export function canEditProduct(role: Role): boolean {
  const permissions = getPermissions(role);
  return permissions.canManageProducts;
}

// Check if user can manage users
export function canManageUsers(role: Role): boolean {
  const permissions = getPermissions(role);
  return permissions.canManageUsers;
}