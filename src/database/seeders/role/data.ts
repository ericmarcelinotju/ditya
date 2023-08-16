export const roles = [
  {
    code: 'super_admin',
    name: 'Super Administrator',
    description: 'Super Administrator: can access all feature',
    permissionModules: ['user', 'role', 'permission', 'product'],
  },
  {
    code: 'admin',
    name: 'Administrator',
    description: 'Administrator: can access administrator application',
    permissionModules: ['user', 'role', 'product'],
  },
  {
    code: 'member',
    name: 'Member',
    description: 'Member: can access booking tickets applications',
    permissionModules: [],
  },
];
