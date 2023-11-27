import {Injectable} from '@angular/core';
import {WeekReport} from "../entity/week-report";
import {Page} from "@yunzhi/ng-common";
import {Action, Store} from '@tethys/store';
import {Observable, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";
import {HttpClient} from "@angular/common/http";

/**
 * 周汇报管理存储状态
 */
interface WeekReportStatus extends Store<WeekReport> {
  pageData: Page<WeekReport>;
  httpParams: { page: number, size: number, name?: string };
  getById: WeekReport;
}
@Injectable({
  providedIn: 'root'
})
export class WeekReportService extends Store<WeekReportStatus>{

  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<WeekReport>(),
      httpParams: {page: 0, size: 0, name: ''}
    }, {instanceMaxCount: 0});
  }

  static pageData(state: WeekReportStatus): Page<WeekReport> {
    return state.pageData;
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
        // 获取state快照
        state.pageData = data as Page<WeekReport>;
        // 更新state
        this.next(state);
      }));
  }

  getById(id: number): Observable<WeekReport> {
    return this.httpClient.get<WeekReport>(`/weekReport/${id}`);
  }

  @Action()
  getContext(id: number, params: { size: number; page: number; name?: string }): Observable<Page<WeekReport>> {
    Assert.isNumber(id, 'id类型不正确');
    Assert.isNumber(params.page, 'page类型不正确');
    Assert.isNumber(params.size, 'size类型不正确');
    const state = this.getState();

    return this.httpClient.get<Page<WeekReport>>(`/weekReport/getContext/${id}`, {params}).pipe(tap(data => {
      if (data) {
        state.pageData = data;
        this.next(state);
      }
    }));
  }
}
