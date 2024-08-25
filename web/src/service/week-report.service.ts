import {Injectable} from '@angular/core';
import {WeekReport} from "../entity/week-report";
import {Page} from "@yunzhi/ng-common";
import {Action, Store} from '@tethys/store';
import {filter, Observable, ReplaySubject, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";
import {HttpClient, HttpParams} from "@angular/common/http";
import {Context} from "../entity/context";
import * as _ from 'lodash';
import {User} from "../entity/user";
import {Role} from "../entity/role";
import {WeekReportModel} from "../app/model/week-report-model";


/**
 * 周汇报管理存储状态
 */
export class WeekReportStatus extends Store<WeekReport> {
  pageData: Page<WeekReport>;
  httpParams: { page: number, size: number, name?: string };
  getById: WeekReport;
  getContextById: Context[];
  id: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeekReportService extends Store<WeekReportStatus> {
  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<WeekReport>(), httpParams: {page: 0, size: 0, name: ''}
    }, {instanceMaxCount: 0});
  }

  static pageData(state: WeekReportStatus): Page<WeekReport> {
    return state.pageData;
  }

  static getContextById(status: WeekReportStatus): Context[] {
    return status.getContextById;
  }

  static getById(status: WeekReportStatus): WeekReport {
    return status.getById;
  }

  /**
   * 创建本次汇报的排名
   * @param weekReportId
   */
  @Action()
  createRankingAction(weekReportId: number): Observable<boolean> {
    return this.httpClient.get<boolean>(`/weekReport/createRanking/${weekReportId}`).pipe(tap(() => {
      this.getContextById(weekReportId);
    }));

    }

  static getId(status: WeekReportStatus): number {
    return status.id;
  }

  /**
   * @Action 调用时会自动订阅返回的Observable
   * @Param payload 查询参数
   */
  @Action()
  pageAction(payload: { page: number, size: number, name?: string }): Observable<Page<WeekReport>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');
    const state = this.snapshot;
    state.httpParams = payload;

    return this.httpClient.get<Page<WeekReport>>('/weekReport/page', {params: payload})
      .pipe(tap(data => {
        state.pageData = data as Page<WeekReport>;
        this.next(state);
      }));
  }

  @Action()
  getById(id: number): Observable<WeekReport> {
    return this.httpClient.get<WeekReport>(`/weekReport/${id}`).pipe(tap(data => {
      const state = this.snapshot;
      state.getById = data as WeekReport;
      this.next(state);
    }));
  }

  @Action()
  getContextById(id: number): Observable<Context[]> {
    const state = this.getState();
    return this.httpClient.get<Context[]>(`/weekReport/getContexts/${id}`)
      .pipe(tap(data => {
      state.getContextById = data as Context[];
      state.id = id;
      this.next(state);
    }))
  }


  getLastContextById(id: number): Observable<Context[]> {
    return this.httpClient.get<Context[]>(`/weekReport/getContexts/${id}`);

  }

  /**
   * 内容里面被选中的用户
   *
   * @param id
   */
  getContextUsers(id: number): Observable<User[]> {
    return this.httpClient.get<User[]>(`/weekReport/getContextUsers/${id}`);
  }

  @Action()
  addAction(weekReportModel: { reportTime: number, roles: Role[] }): Observable<WeekReport> {
    weekReportModel = weekReportModel as WeekReportModel;
    return this.httpClient.post<WeekReport>('/weekReport', weekReportModel).pipe(tap((data: WeekReport) => {
      const state = this.snapshot;
      if (state.pageData) {
        state.pageData.content.unshift(data);
      }
      this.next(state);
      this.pageAction(state.httpParams);
    }));
  }

  @Action()
  updateAction(id: number, weekReport: WeekReport): Observable<WeekReport> {
    Assert.isNumber(id, 'id类型不正确');
    weekReport = weekReport as WeekReport;

    return this.httpClient.put<WeekReport>(`/weekReport/${id}`, weekReport)
      .pipe(tap(data => {
        const state = this.snapshot;
        weekReport = _.find(state.pageData.content, {id});
        if (weekReport) {
          weekReport.reportTime = data.reportTime;
        }
        this.next(state);
        this.pageAction(state.httpParams);
      }));
  }

  @Action()
  updateContextAction(weekReportId: number, contextUserIds: number[]): Observable<Context[]> {
    Assert.isNumber(weekReportId, 'id类型不正确');

    const context = {contextUserIds};
    return this.httpClient.put<Context[]>(`/weekReport/contexts/${weekReportId}`, {contextUserIds})
      .pipe(tap(contexts => {
        const state = this.snapshot;
        this.getContextById(weekReportId);
        this.next(state);
      }));
  }

  @Action()
  updateVoteAction(weekReportId: number, userIds : number[]): Observable<boolean> {

    return this.httpClient.put<boolean>(`/weekReport/vote/${weekReportId}`, {userIds}).pipe(
      tap(() => {
        this.getContextById(weekReportId);
      })
    );
  }

  @Action()
  deleteAction(id: number): Observable<void> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.delete<void>(`/weekReport/${id}`).pipe(tap(() => {
      const state = this.getState();
      state.pageData.content = state.pageData.content.filter(v => v.id !== id);
      this.next(state);
      this.pageAction(state.httpParams);
    }));
  }

  GenerateRank(id: number): Observable<WeekReport>{
    Assert.isNumber(id, 'id类型不正确');
    return null;
  }

}
