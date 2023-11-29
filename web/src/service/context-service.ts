import {Injectable} from "@angular/core";
import {Context} from "../entity/context";
import {Page} from "@yunzhi/ng-common";
import {Action, Store} from "@tethys/store";
import {Observable, tap} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {Assert} from "@yunzhi/utils";

/**
 * 周汇报内容存储状态
 */
interface ContextStatus extends Store<Context> {
  getById: Context;
  pageData: Page<Context>;
  httpParams: { page: number, size: number, name?: string };
}
/**
 * 汇报内容service
 */
@Injectable({
  providedIn: 'root'
})
export class ContextService extends Store<ContextStatus>{
  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<Context>(),
      httpParams: {page: 0, size: 0, name: ''},
    });
  }

  static getById(state: ContextStatus ): Context {
    return state.getById;
  }
  @Action()
  getById(id: number): Observable<Context>{
    Assert.isNumber(id, 'id 类型不正确');

    return this.httpClient.get<Context>(`/context/${id}`).pipe(tap(data => {
      const state = this.getState();
      Assert.isNotNullOrUndefined(data);
      state.getById = data as Context;

      this.next(state);
    }));
  }
}
