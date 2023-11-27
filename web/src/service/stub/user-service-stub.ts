import {Observable, of} from "rxjs";
import {User} from "../../entity/user";
import {randomNumber, randomString} from "@yunzhi/utils";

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
}
