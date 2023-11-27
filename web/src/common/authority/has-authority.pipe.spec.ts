import {HasAuthorityPipe} from './has-authority.pipe';
import {UserService} from "../../service/user.service";
import {User} from "../../entity/user";
import {of} from "rxjs";

describe('HasAuthorityPipe', () => {
  const userService: jasmine.SpyObj<UserService> = jasmine.createSpyObj('UserService', ['getCurrentLoginUser$']);
  const user = {role: {name: 'role_admin'}} as User;
  const pipe = new HasAuthorityPipe(userService);
  userService.getCurrentLoginUser$.and.returnValue(of(user))
  userService.currentLoginUser = user;

  it('有权限', () => {
    expect(pipe.transform('role_admin')).toBeTruthy();
  });

  it('没有权限 ', () => {
    expect(pipe.transform('role')).toBeFalse();
  });
});
