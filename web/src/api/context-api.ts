import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import { randomNumber, randomString} from "@yunzhi/utils";
import {Context} from "../entity/context";
import {User} from "../entity/user";

/**
 * 汇报内容Api
 */
export class ContextApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/context/(\\d+)',
        method: 'GET',
        result: (urlMather: string[], options: RequestOptions) => {
          const id = urlMather ? +urlMather[1] : randomNumber(10);

          return {
            id,
            user: this.getUser(),
            lastStudyPlan: randomString('学习php'),
            nextStudyPlan: randomString('学习angular'),
            finishStatus: randomNumber(100),
            attend: true,
          } as Context
        }
      },
      {
        url: '/context/(\\d+)',
        method: 'PUT',
        result: (urlMather: string[], options: RequestOptions) => {
          const id = urlMather ? +urlMather[1] : randomNumber(10);
          const body = options.body as Context;

          return {
            id,
            user: this.getUser(),
            lastStudyPlan: body.lastStudyPlan,
            nextStudyPlan: body.nextStudyPlan,
            finishStatus: body.finishStatus,
            attend: body.attend,
          } as Context
        }
      },
      {
        method: 'PUT',
        url: '/context/changeAttendState/(\\d+)',
        result: true,
      }
    ];
  }

  getUser() {
    return {
      id: randomNumber(),
      name: randomString('姓名', 2),
      contactPhone: randomString('18100000000'),
      dirtyContactPhone: randomString('181****0000'),
      username: randomString('0304210123'),
      password: randomString('yunzhi'),
      role: {}
    } as User;
  }
}
