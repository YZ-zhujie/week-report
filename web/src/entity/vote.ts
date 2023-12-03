import {User} from "./user";
import {WeekReport} from "./week-report";

/**
 * 投票实体
 */
export interface Vote {
  id: number,
  /*属于那次汇报*/
  weekReport: WeekReport;
  /*投票人*/
  voteUser: User,
  /*投票情况*/
  voteDetails: {rank: number, user: User}[],
  /*投票时间*/
  createTime: number,
}
