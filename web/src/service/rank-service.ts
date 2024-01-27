import {Injectable} from "@angular/core";
import {Action, Store} from "@tethys/store";
import {Rank} from "../entity/rank";
import {Page} from "@yunzhi/ng-common";
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";
import {Detail} from "../entity/detail";

/**
 * 总排名存储状态
 */
interface RankStatus extends Store<Rank> {
  pageData: Page<Rank>;
  httpParams: { size: number, page: number },
  getById: Rank
}
@Injectable({
  providedIn: 'root'
})
export class RankService extends Store<RankStatus>{
  constructor(private httpClient: HttpClient,
              private router: Router) {
    super({
      pageData: new Page<Rank>(),
      httpParams: { page: 0, size: 0 }
    });
  };

  static pageData(status: RankStatus): Page<Rank> {
    return status.pageData;
  }

  static getById(status: RankStatus): Rank {
    return status.getById;
  }

  @Action()
  pageDataAction(param: { page: number; size: number}): Observable<Page<Rank>> {
    Assert.isNumber(param.size, 'size 类型不正确');
    Assert.isNumber(param.page, 'page 类型不正确');
    // 获取当前的状态
    const state = this.getState();
    // 保存httParam 信息
    state.httpParams = param;

    return this.httpClient.get<Page<Rank>>('/rank/page', {params: param})
      .pipe(tap(data => {
        // 进行断言，数据不能为空
        Assert.isNotNullOrUndefined(data, '数据不能为空');

        state.pageData = data as Page<Rank>;
        // 更新最新数据
        this.next(state);
      }));
  }

  @Action()
  getById(id: number): Observable<Rank> {
    return this.httpClient.get<Rank>(`/rank/${id}`);
  }

  getByRankDetail(id: number): Observable<Detail[]> {
    return this.httpClient.get<Detail[]>(`/rank/getByRankDetail/${id}`);
  }
  
  getTop1Rank(): Observable<Rank> {
    return this.httpClient.get<Rank>(`/rank/top1Rank`);
  }
  
}
