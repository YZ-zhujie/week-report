import {User} from "./user";
import {Context} from "./context";
import {Vote} from "./vote";

/**
 * 周汇报实体
 */
export interface WeekReport {
  id: number;
  /*名称*/
  name: string;
  /*创建时间*/
  createTime: number;
  /*汇报时间*/
  reportTime: number;
  /*创建汇报的人*/
  createUser: User;
  /*汇报内容*/
  content: Context[];
  /*投票情况*/
  votes: Vote;
}
