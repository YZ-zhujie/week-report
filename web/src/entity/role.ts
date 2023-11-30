/**
 * 角色实体
 */
export interface Role {
  id: number;
  /** 角色名称*/
  name: 'role_admin' | 'role_old_user' | 'role_user';
  /** 权重*/
  weight: number;
}
