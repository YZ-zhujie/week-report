import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {Assert, randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import {generatePage} from "@yunzhi/ng-common";
import {WeekReport} from "../entity/week-report";
import {Role} from "../entity/role";
import {User} from "../entity/user";
import {Context} from "../entity/context";
import {Vote} from "../entity/vote";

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
              id: randomNumber(20),
              name: randomString('第二次周汇报'),
              createTime: new Date().getTime(),
              reportTime: new Date(2023, 10, 28).getTime(),
              createUser: this.getCurrentUser() as User,
              users: this.getAllUsers() as User[],
              content: this.getContext() as Context[],
              votes: {} as Vote,
            } as WeekReport;
          });
        }
      },
      {
        method: 'GET',
        url: '/weekReport/(\\d+)',
        result: (urlMatches: any) => {
          const id = +urlMatches[1];
          Assert.isTrue(Number.isInteger(id), 'id must be number');
          return this.getOneWeekReport(id);
        }
      },
      {
        method: 'GET',
        url: '/weekReport/getContexts/(\\d+)',
        result: (urlMatches: any) => {
          const id = +urlMatches[1];
          Assert.isTrue(Number.isInteger(id), 'id must be number');
          return this.getContext();
        }
      },
      {
        method: 'POST',
        url: '/weekReport',
        result: (urlMatches: any, options: {body: {reportTime: number | null }}) => {
         const reportTime = options.body.reportTime;
          return {
            id: randomNumber(20),
            createTime: new Date().getTime(),
            reportTime: reportTime,
            createUser: this.getCurrentUser()
          } as WeekReport;
        }
      },
      {
        method: 'PUT',
        url: `/weekReport/(\\d+)`,
        result: (urlMatcher: string[], option: {reportTime: number}) => {
          let reportTime;
          let id;
          if (urlMatcher) {
            id = +urlMatcher[1];
          }
          if (option) {
            reportTime = option.reportTime;
          }

          Assert.isNumber(id, 'id must be set');
          Assert.isString(option.reportTime, 'name must be set');

          return {
            id,
            reportTime: reportTime
          } as WeekReport;
        }
      },
      {
        method: 'GET',
        url: '/weekReport/createRanking/(\\d+)',
        result: (urlMatches: any, options: {body: {reportTime: number | null }}) => {
        }
      },
    ];
  }

  getCurrentUser() {
    return {
      id: randomNumber(10),
      name: randomString('姓名', 2),
      contactPhone: randomString('18100000000'),
      dirtyContactPhone: randomString('181****0000'),
      username: randomString('0304210123'),
      password: randomString('yunzhi'),
      role: this.getRole[randomNumber(3)]
    } as User;
  }
  getRole=  [
    {
      id: 1,
      name: 'role_admin',
      weight: 5,
    },
    {
      id: 2,
      name: 'role_user',
      weight: 3,
    },
    {
      id: 3,
      name: 'role_old_user',
      weight: 2,
    },
  ] as Role[];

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
    const studyPlans = ['学习php', '学习html', '学习python', '周汇报系统'];
    const finish = ['按计划完成', '超计划完成', '落后计划'];
    for(let i = 1; i <= 10; i++){
      const context = {
        id: i,
        user: this.getCurrentUser(),
        lastRank: randomNumber(10),
        lastStudyPlan: randomString(studyPlans[Math.floor(Math.random() * studyPlans.length)]),
        nextStudyPlan: randomString(studyPlans[Math.floor(Math.random() * studyPlans.length)]),
        finishStatus: randomString(finish[Math.floor(Math.random() * finish.length)]),
        random: randomBoolean(),
        attend: randomBoolean(),
        rank: 0 as number
      } as Context;
      contexts.push(context);
    }
    return contexts;
  }

  getOneWeekReport(id: number) {
    return {
      id,
      name: randomString('第一次周汇报'),
      createTime: new Date().getTime(),
      reportTime: new Date(2023, 10, 28).getTime(),
      createUser: this.getCurrentUser(),
      users: this.getAllUsers(),
      content: this.getContext(),
      votes: {} as Vote
    } as WeekReport
  }
}
