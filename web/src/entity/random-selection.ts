import {User} from "./user";
import {WeekReport} from "./week-report";

/**
 * 随机选人实体
 */
export interface RandomSelection {
  id: number;
  /*属于那次周汇报*/
  weekReport: WeekReport;
  /*选中的人*/
  users: User[];
  /*选人日期*/
  createTime: number;

  weekReport: WeekReport;
}
