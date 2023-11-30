import { PermissionMethod } from 'src/constant/enum';

export const crudPermissions = [
  { module: 'variant_category' },
  { module: 'variant' },
  { module: 'product_category' },
  { module: 'product' },
  { module: 'project' },
  { module: 'quotation' },
  { module: 'client' },
  { module: 'contract' },
  { module: 'purchase' },
  { module: 'user' },
  { module: 'role' },
  { module: 'permission' },
  { module: 'division' },
  {
    module: 'report',
    method: [PermissionMethod.GET],
  },
  {
    feature: 'setting',
    method: [PermissionMethod.GET, PermissionMethod.PUT],
  },
];
