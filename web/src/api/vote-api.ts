import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {Vote} from "../entity/vote";
import {User} from "../entity/user";
import {Role} from "../entity/role";
import {roles} from "./user-api";

/**
 *投票模拟Api
 */
export class VoteApi implements MockApiInterface{
  private name = '';
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/vote/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          this.name = params.get('name') ? params.get('name') : '';

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<Vote>(page, size, index => {
            return {
              id: randomNumber(20),
              voter: this.getVoter(),
              voteTime: new Date().getTime(),
            } as Vote;
          });
        }
      },
    ];
  }

  getVoter() {
    return {
      id: randomNumber(),
      name: this.name ? this.name : randomString('姓名', 2),
      contactPhone: randomString('18100000000'),
      dirtyContactPhone: randomString('181****0000'),
      username: randomString('0304210123'),
      password: randomString('yunzhi'),
      role: {
        id: randomNumber(),
        name: roles[randomNumber(this.name.length)] ,
        weight: 5
      } as Role
    } as User;
  }
}
