import {RandomSelection} from "../entity/random-selection";
import {Page} from "@yunzhi/ng-common";
import {Injectable} from "@angular/core";
import {Action, Store} from "@tethys/store";
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {Vote} from "../entity/vote";
import {Observable, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";

/**
 * 随机选人记录管理存储状态
 */
interface RandomSelectionStatus extends Store<RandomSelection> {
  pageData: Page<RandomSelection>;
  httpParams: { size: number, page: number, name?: string },
}
/**
 * 随机选人service
 */
@Injectable({
  providedIn: 'root'
})
export class RandomSelectionService extends Store<RandomSelectionStatus>{

  constructor(private httpClient: HttpClient,
              private router: Router) {
    super({
      pageData: new Page<RandomSelection>(),
      httpParams: {page: 0, size: 0, name: ''}
    });
  };

  static pageData(status: RandomSelectionStatus): Page<RandomSelection> {
    return status.pageData;
  }

  @Action()
  pageDataAction(param: { page: number; size: number; name?: string }): Observable<Page<RandomSelection>> {
    Assert.isNumber(param.size, 'size 类型不正确');
    Assert.isNumber(param.page, 'page 类型不正确');
    // 获取当前的状态
    const state = this.getState();
    // 保存httParam 信息
    state.httpParams = param;

    return this.httpClient.get<Page<RandomSelection>>('/randomSelection/page', {params: param})
      .pipe(tap(data => {
        // 进行断言，数据不能为空
        Assert.isNotNullOrUndefined(data, '数据不能为空');

        state.pageData = data as Page<RandomSelection>;
        // 更新最新数据
        this.next(state);
      }));
  }
}
