import {User} from "./user";

/**
 * 总排名实体
 */
export interface Rank {
  id: number;
  /*总排名情况*/
  detail: {rank: number, user: User}[];
  /*生成日期*/
  createTime: number;
}
