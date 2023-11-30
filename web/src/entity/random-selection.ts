import {User} from "./user";

/**
 * 随机选人实体
 */
export interface RandomSelection {
  id: number;
  /*选中的人*/
  users: User[];
  /*选人日期*/
  createTime: number;
}
