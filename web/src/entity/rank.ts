import {User} from "./user";
import {WeekReport} from "./week-report";

/**
 * 总排名实体
 */
export interface Rank {
  id: number;
  /*周汇报*/
  weekReport: WeekReport;
  /*总排名情况*/
  detail: {rank: number, user: User}[];
  /*生成日期*/
  createTime: number;
}
