import {User} from "./user";

/**
 * 周汇报内容实体
 */
export interface Context {
  id: number;
  /*汇报内容的所属者*/
  user: User;
  /*上周排名*/
  lastRank: number;
  /*上周的学习计划*/
  lastStudyPlan: string;
  /*本周的学习计划*/
  nextStudyPlan: string;
  /*上周学习情况的完成情况（自我评分）*/
  finishStatus: number;
  /*是否选中需要参与本周汇报*/
  random: boolean;
  /*考勤*/
  attend: boolean;
  /*排名*/
  rank: number;
  score: number;

}
