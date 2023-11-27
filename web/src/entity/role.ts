/**
 * 角色实体
 */
export interface Role {
  toUpperCase(): unknown;
  id: number;
  /** 角色名称*/
  name: string;
  /** 权重*/
  weight: number;
}
