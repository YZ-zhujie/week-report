import {ApiInjector, MockApiInterface} from "@yunzhi/ng-mock-api";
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
        result: {
          id: randomNumber(),
          user: this.getUser(),
          lastStudyPlan: randomString('学习php'),
          nextStudyPlan: randomString('学习angular'),
          finishStatus: randomString('很好')
        } as Context
      },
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
