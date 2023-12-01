import {User} from "./user";

/**
 * 选人记录实体
 */
export interface RandomSelection {
  id: number;
  
  /** 选到的人*/
  users: User[];
  
  /** 创建时间*/
  createTime: number;
}
