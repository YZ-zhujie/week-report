import {Role} from "./role";

/**
 * 用户实体
 */
export interface User {
  id: number;
  /*姓名*/
  name: string;
  /*联系电话*/
  contactPhone: string;
  /*脏的联系电话*/
  dirtyContactPhone: string;
  /*用户名（学号）*/
  username: string;
  /*密码*/
  password: string;
  /*角色*/
  role: Role

  /** todo
   * 后面还会补充角色，
   * */
}
