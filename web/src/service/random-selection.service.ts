import { Injectable } from '@angular/core';
import {RandomSelection} from "../entity/random-selection";
import {Page} from "@yunzhi/ng-common";
import {Store} from "@tethys/store";
import {HttpClient} from "@angular/common/http";
import {Observable, tap} from "rxjs";
import {Assert} from "@yunzhi/utils";

/**
 * 选人记录状态管理
 */
interface RandomSelectionStatus extends Store<RandomSelection> {
  pageData: Page<RandomSelection>;
  httpParams: { page: number, size: number, name?: string };
}

@Injectable({
  providedIn: 'root'
})
export class RandomSelectionService extends Store<RandomSelectionStatus>{

  constructor(private httpClient: HttpClient) {
    super({
      pageData: new Page<RandomSelection>(),
      httpParams: {page: 0, size: 0, name: ''}
    });
  }
  
  static pageData(state: RandomSelectionStatus): Page<RandomSelection> {
    return state.pageData;
  }
  
  pageAction(payload: { page: number, size: number, name?: string }): Observable<Page<RandomSelection>> {
    Assert.isNumber(payload.page, 'page不能为空');
    Assert.isNumber(payload.size, 'size不能为空');
    const state = this.snapshot;
    state.httpParams = payload;
    
    return this.httpClient.get<Page<RandomSelection>>('/randomSelection/page', {params: payload})
      .pipe(tap(data => {
        // 获取state快照
        state.pageData = data as Page<RandomSelection>;
        // 更新state
        this.next(state);
      }));
  }
  
}
