import {Injectable} from "@angular/core";
import {Action, Store} from "@tethys/store";
import {Observable, tap} from "rxjs";
import {Page} from "@yunzhi/ng-common";
import {Vote} from "../entity/vote";
import {Assert} from "@yunzhi/utils";
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";

/**
 * 用户管理存储状态
 */
interface VoteStatus extends Store<Vote> {
  pageData: Page<Vote>;
  httpParams: { size: number, page: number, name?: string },
}
/**
 * 投票service
 */
@Injectable({
  providedIn: 'root'
})
export class VoteService extends Store<VoteStatus>{

  constructor(private httpClient: HttpClient,
              private router: Router) {
    super({
      pageData: new Page<Vote>(),
      httpParams: {page: 0, size: 0, name: ''}
    });
  };

  static pageData(status: VoteStatus): Page<Vote> {
    return status.pageData;
  }

  @Action()
  pageDataAction(param: { page: number; size: number; name?: string }): Observable<Page<Vote>> {
    Assert.isNumber(param.size, 'size 类型不正确');
    Assert.isNumber(param.page, 'page 类型不正确');
    // 获取当前的状态
    const state = this.getState();
    // 保存httParam 信息
    state.httpParams = param;

    return this.httpClient.get<Page<Vote>>('/vote/page', {params: param})
      .pipe(tap(data => {
        // 进行断言，数据不能为空
        Assert.isNotNullOrUndefined(data, '数据不能为空');

        state.pageData = data as Page<Vote>;
        // 更新最新数据
        this.next(state);
      }));
  }

  /*
  * 根据id获取用户的投票记录
  *
  * */
  @Action()
  getVoteById(id: number, param: { page: number; size: number; name?: string }): Observable<Page<Vote>>{
    Assert.isNumber(id, 'id 类型不正确');
    Assert.isNumber(param.size, 'size 类型不正确');
    Assert.isNumber(param.page, 'page 类型不正确');

    const state = this.getState();
    state.httpParams = param;
    return this.httpClient.get<Page<Vote>>(`/vote/getVoteById/${id}`, {params: param}).pipe(tap(data => {
      // 进行断言，数据不能为空
      Assert.isNotNullOrUndefined(data, '数据不能为空');

      state.pageData = data as Page<Vote>;
      // 更新最新数据
      this.next(state);
    }));
  }

}
