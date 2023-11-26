import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomNumber, randomString, randomTimestamp} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {WeekReport} from "../entity/week-report";
import {Role} from "../entity/role";
import {User} from "../entity/user";
import {Context} from "../entity/context";

export class WeekReportApi implements MockApiInterface{
  getInjectors(): ApiInjector[] {
    return [
      {
        method: 'GET',
        url: '/weekReport/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '';

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<WeekReport>(page, size, index => {
            return {
              id: randomNumber(),
              createTime: new Date().getTime(),
              reportTime: null,
              createUser: this.getCurrentUser() as User,
              users: this.getAllUsers() as User[],
              content: this.getContext() as Context[],
            } as WeekReport;
          });
        }
      },
    ];
  }

  getCurrentUser() {
    return {
      id: randomNumber(),
      name: randomString('姓名', 2),
      contactPhone: randomString('18100000000'),
      dirtyContactPhone: randomString('181****0000'),
      username: randomString('0304210123'),
      password: randomString('yunzhi'),
      role: {
        id: randomNumber(),
        name: randomString()
      } as Role
    } as User;
  }

  getAllUsers(){
    const users = [];
    for(let i = 1; i < 10; i++){
      const user = {
        id: i,
        name: randomString('姓名', 2),
        contactPhone: randomString('18100000000'),
        dirtyContactPhone: randomString('181****0000'),
        username: randomString('0304210123'),
        password: randomString('yunzhi'),
        role: {
          id: randomNumber(),
          name: randomString()
        } as Role
      } as User;
      users.push(user);
    }
    return users;
  }

  getContext(){
    const contexts = [];
    for(let i = 1; i < 10; i++){
      const context = {
        id: i,
        user: this.getCurrentUser(),
        lastStudyPlan: contexts ? null : contexts[ i-1 ].nextStudyPlan,
        nextStudyPlan: null,
        finishStatus: null,
        random: true,
        isAttend: true
      } as Context;
      contexts.push(context);
    }
    return contexts;
  }
}
