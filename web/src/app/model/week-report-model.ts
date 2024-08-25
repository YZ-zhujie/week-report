import {Role} from "../../entity/role";

/**
 * 创建汇报所需模块
 */
export interface WeekReportModel {
  reportTime: number;
  roles: Role[];
}
