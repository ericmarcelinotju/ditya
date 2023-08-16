import { PermissionMethod } from 'src/constant/enum';

export const crudPermissions = [
  { module: 'user' },
  { module: 'role' },
  { module: 'permission' },
  { module: 'product' },
  {
    module: 'report',
    method: [PermissionMethod.GET],
  },
  {
    feature: 'setting',
    method: [PermissionMethod.GET, PermissionMethod.PUT],
  },
];
