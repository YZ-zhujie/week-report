import {Injectable} from "@angular/core";
import {Context} from "../entity/context";
import {Page} from "@yunzhi/ng-common";
import {Action, Store} from "@tethys/store";
import {Observable, tap} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {Assert} from "@yunzhi/utils";
import * as _ from "lodash";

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
export class ContextService extends Store<ContextStatus> {
    constructor(private httpClient: HttpClient) {
        super({
            pageData: new Page<Context>(),
            httpParams: {page: 0, size: 0, name: ''},
        });
    }

    static getById(state: ContextStatus): Context {
        return state.getById;
    }

    @Action()
    getById(id: number): Observable<Context> {
        Assert.isNumber(id, 'id 类型不正确');

        return this.httpClient.get<Context>(`/context/${id}`).pipe(tap(data => {
            const state = this.getState();
            Assert.isNotNullOrUndefined(data);
            state.getById = data as Context;

            this.next(state);
        }));
    }

    @Action()
    updateAction(id: number, context: { finishStatus: string, nextStudyPlan: string, lastStudyPlan: string, weekReportId: number }): Observable<Context> {
        Assert.isNumber(id, 'id类型不正确');
        Assert.isNotNullOrUndefined(context, 'patient类型不能为空');

        return this.httpClient.put<Context>(`/context/${id}`, context).pipe(tap(data => {
            Assert.isNotNullOrUndefined(data, '返回的数据不能为空');

            const state = this.getState();
            const newContext = _.find(state.pageData.content, {id});
            if (newContext) {
                newContext.finishStatus = data.finishStatus;
                newContext.nextStudyPlan = data.nextStudyPlan;
                newContext.lastStudyPlan = data.lastStudyPlan;
            }
            this.next(state);
        }));
    }

    @Action()
    changeAttendState(id: number): Observable<boolean> {
        Assert.isNumber(id, 'id类型不正确');

        return this.httpClient.put<boolean>(`/context/${id}`, {}).pipe(tap(v => {
            this.getById(id).subscribe(data => {
                Assert.isNotNullOrUndefined(data);

                const state = this.getState();
                data.attend = v;
                this.next(state);
            })
        }));
    }
}
