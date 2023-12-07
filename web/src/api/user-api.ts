import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpErrorResponse, HttpHeaders, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {Assert, randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import {User} from "../entity/user";
import {generatePage} from "@yunzhi/ng-common";
import {Role} from "../entity/role";

export const roles = [
  'role_admin', 'role_user', 'role_old_user'
];

export class UserApi implements MockApiInterface {

  private sessionKey = 'currentLoginUser';

  getOneUser(id: number): User {
    return {
      id,
      username: randomString('username', 4),
      name: randomString('name', 4),
      contactPhone: '13800138000',
      role: {
        id: randomNumber(3) + 1 ,
        name: roles[Math.floor(Math.random() * roles.length)]
      }
    } as User;
  }

  /**
   * 模拟成员
   * @private
   */
  private names = [
    '潘老师', '吴季分', '柯晓彬', '祝杰'
  ];

  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/user/login',
        method: 'GET',
        description: '登录',
        result: (urlMatches: any, options: { headers: HttpHeaders }) => {
          const auth = options.headers.get('Authorization');
          if (auth === null) {
            const xAuthToken = options.headers.get('x-auth-token');
            if (xAuthToken === null) {
              return new Observable<HttpErrorResponse>(subscriber => {
                subscriber.error(new HttpErrorResponse({status: 401}));
                subscriber.complete();
              });
            } else {
              return {};
            }
          } else {
            const auths = atob(auth!.substring(6)).split(':');

            const username = auths[0];
            const password = auths[1];
            //设定为用户名不为null 密码为yunzhi 可登录
            if (username !== null && password === 'yunzhi') {
              const user = {
                id: randomNumber(),
                username,
                password,
              } as User;
              // 设置user基本信息
              user.name = randomString('姓名');
              this.setCurrentLoginUser(user);
              return user;
            } else {
              return new Observable<HttpErrorResponse>(subscriber => {
                subscriber.error(new HttpErrorResponse({status: 401}));
                subscriber.complete();
              });
            }
          }
        }
      },
      {
        method: 'GET',
        url: '/user/currentLoginUser',
        description: '获取当前登录用户',
        result: () => {
          return {
            id: 1,
            username: randomString('userName', 4),
            name: randomString('name', 4),
            dirtyContactPhone: '159****9890',
            contactPhone: '15934649890',
            role: {
              name: 'role_admin'
            }
          } as User;
        }
      },
      {
        method: 'GET',
        url: '/user/page',
        result: (urlMatcher: any, options: RequestOptions) => {
          const params = options.params as HttpParams;
          const page = +params.get('page');
          const size = +params.get('size');
          const name = params.get('name') ? params.get('name') : '';

          Assert.isInteger(page, 'page类型不正确');
          Assert.isInteger(size, 'size类型不正确');
          return generatePage<User>(page, size, index => {
            return {
              id: index + 1,
              name: name ? randomString(name, 2) : randomString(this.names[Math.floor(Math.random() * this.names.length)]),
              // contactPhone: randomString('18100000000'),
              dirtyContactPhone: randomString('181****0000'),
              username: randomString('0304210123'),
              password: randomString('yunzhi'),
              status: randomBoolean(),
              role: {
                id: randomNumber(),
                name: roles[Math.floor(Math.random() * roles.length)]
              } as Role
            } as User;
          });
        }
      },
      {
        method: 'POST',
        url: '/user',
        result: (urlMatcher: any, options: {body: {name: string, username: string, contactPhone: string}}) => {
          const user = options.body as User;
          return {
            id: randomNumber(10),
            name: user.name,
            username: user.username,
            dirtyContactPhone: '181****0000',
            status: true,
            role: user.role
          } as User
        }
      },
      {
        url: '/user/resetPassword/(\\d+)',
        method: 'PUT',
        result: randomString('', 6)
      },
      {
        url: '/user/(\\d+)',
        method: 'GET',
        result: (urlMatcher: any) => {
          const id = urlMatcher['id'] ?  +urlMatcher['id']: randomNumber(10);
          return this.getOneUser(id);
    }
      },
      {
        url: '/user/(\\d+)',
        method:  'PUT',
        result: (urlMatcher: string[], options: {body: {name: string, username: string, contactPhone: string}}) => {
          const user = options.body as User;
          const id = +urlMatcher[1];
          return {
            id,
            name: user.name,
            username: user.username,
            dirtyContactPhone: '181****0000',
            status: true,
            role: user.role
          } as User
        }
      },
      {
        url: '/user/(\\d+)',
        method: 'DELETE',
      },
      {
        url: '/user/changeStatus/(\\d+)',
        method: 'PUT',
        result: randomBoolean()
      },
      {
        url: '/user/getAll',
        method: 'GET',
        result: (urlMatch: string[], options: RequestOptions) => {
          const param = options.params as HttpParams;
          const name = param.get('name') ? param.get('name') : '';
          return this.getUsers(randomNumber(20), name);
        }
      },
      {
        method: 'PUT',
        url: '/user/updatePassword',
        description: '修改密码'
      },
      {
        method: 'GET',
        url: '/user/checkPasswordIsRight',
        description: '验证密码是否正确',
        result: (urlMatches: any, options: RequestOptions) => {
          const param = options.params as HttpParams;
          const oldPassword = param.get('oldPassword');
          Assert.isString(oldPassword, 'oldPassword 不能为空');

          return oldPassword !== 'yunzhi';
        }
      },
      {
        url: '/user/contactPhone/(\\d+)',
        method: 'GET',
        description: '联系人电话',
        result: () => {
          return 159 + (Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000).toString() + '9890';
        }
      },
      {
        url: '/user/usernameExist',
        method: 'GET',
        result: (urlMatcher: any, options: RequestOptions): boolean => {
          const param = options.params as HttpParams;
          const username = param.get('username');
          return username === '0304210123';
        },
      },
      {
        url: '/user/contactPhoneExist',
        method: 'GET',
        result: (urlMatcher: any, options: RequestOptions): boolean => {
          const param = options.params as HttpParams;
          const contactPhone = param.get('contactPhone');
          return contactPhone === '18184455760';
        },
      }
    ];
  }

  /**
   * 设置当前登录用户
   * @param user 用户
   */
  private setCurrentLoginUser(user: User): void {
    localStorage.setItem(this.sessionKey, JSON.stringify(user));
  }

  getUsers(size: number, name?: string): User[] {
    const users = new Array<User>();

    for (let i = 0; i < size; i++) {
      const user = {
        id: i,
        name: name ? randomString(name, 4) : randomString('', 4),
        contactPhone: randomString('15838583930'),
        dirtyContactPhone: randomString('158****3930'),
        username: randomString('', 6),
        password: randomString('', 6),
        role: {},
        status: randomBoolean(),
      } as User;
      users.push(user);
    }
    return users;
  }
}
