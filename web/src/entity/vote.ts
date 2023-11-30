import {User} from "./user";

/**
 * 投票实体
 */
export interface Vote {
  id: number,
  /*投票人*/
  voter: User,
  /*投票情况*/
  /*投票时间*/
  voteTime: number,
}
