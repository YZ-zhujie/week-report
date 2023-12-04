import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {RandomSelection} from "../entity/random-selection";
import {User} from "../entity/user";
import {WeekReport} from "../entity/week-report";

/**
 * 随机选人模拟Api
 */
export class RandomSelectionApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/randomSelection/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<RandomSelection>(page, size, index => {
            return {
              id: randomNumber(20),
              weekReport: {name: randomString('第四次周汇报')} as WeekReport,
              users: [
                {
                  name: '张三'
                } as User,
                {
                  name: '李四'
                } as User,
                {
                  name: '周雨彤'
                } as User
              ],
              createTime: new Date().getTime(),
            } as RandomSelection;
          });
        }
      },
    ];
  }
}
