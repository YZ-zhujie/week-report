import {Observable, of} from "rxjs";
import {User} from "../../entity/user";
import {Assert, randomNumber, randomString} from "@yunzhi/utils";

export class UserServiceStub {

  getCurrentLoginUser$(): Observable<User> {
    const user = {
      username: randomString('', 4),
      role: {
        id: 0,
        name: 'role_admin',
        weight: 5
      }
    } as User;
    return of(user);
  }

  /**
   * 获取当前用户手机号
   */
  getContactPhone(id: number): Observable<string> {
    Assert.isNumber(id, 'id 类型不正确');

    return of('13900000000');
  }
}
