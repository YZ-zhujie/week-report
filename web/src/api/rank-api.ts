import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {Rank} from "../entity/rank";
import {User} from "../entity/user";
import {WeekReport} from "../entity/week-report";
import {Detail} from "../entity/detail";

/**
 * 总排名模拟Api
 */
export class RankApi implements MockApiInterface{
  private details = [
    {
      rank: randomNumber(10),
      user: {
        id: randomNumber(),
        name: '张三'
      } as User,
    },
    {
      rank: randomNumber(10),
      user: {
        id: randomNumber(),
        name: '李四'
      } as User,
    },
    {
      rank: randomNumber(10),
      user: {
        id: randomNumber(),
        name: '王五'
      } as User,
    }
  ]

  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/rank/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<Rank>(page, size, index => {
            return {
              id: index + 1,
              weekReport: {
                id: randomNumber(10),
                name: randomString('第三次周汇报')
              } as WeekReport,
              detail: this.details,
              createTime: new Date().getTime()
            } as Rank;
          });
        }
      },
      {
        method: 'GET',
        url: '/rank/(\\d+)',
        result: (urlMatches: any) => {
          const id = +urlMatches[1];
          Assert.isTrue(Number.isInteger(id), 'id must be number');
          return {
            id,
            detail: this.details,
            createTime: new Date().getTime()
          } as Rank;
        }
      },
      {
        method: 'GET',
        url: '/rank/getByRankDetail/(\\d+)',
        result: this.details as Detail[]
      }
    ];
  }
}
