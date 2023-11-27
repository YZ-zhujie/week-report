import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {map, Observable, ReplaySubject, tap} from "rxjs";
import {User} from "../entity/user";
import {Action, Store} from "@tethys/store";
import {Page} from "@yunzhi/ng-common";
import {Assert} from '@yunzhi/utils';


/**
 * 用户管理存储状态
 */
interface UserStatus extends Store<User> {
  pageData: Page<User>;
  httpParams: { size: number, page: number, name?: string },
  getById: User;
}

/**
 * 用户管理service
 */
@Injectable({
  providedIn: 'root'
})
export class UserService extends Store<UserStatus> {
  public currentLoginUser: User;

  static pageData(status: UserStatus): Page<User> {
    return status.pageData;
  }

  constructor(private httpClient: HttpClient,
              private router: Router) {
    super({
      pageData: new Page<User>(),
      httpParams: {page: 0, size: 0, name: ''}
    });

    if (!this.router.url.startsWith(`/login`)) {
      this.initCurrentLoginUser();
    }
  }

  currentLoginUser$ = new ReplaySubject<User>(1);

  setCurrentLoginUser(user: User): void {
    this.currentLoginUser = user;
    this.currentLoginUser$.next(user);
  }

  getCurrentLoginUser$(): Observable<User> {
    return this.currentLoginUser$;
  }


  login(user: { username: string; password: string }): Observable<User> {
    user = user as User;
    let headers = new HttpHeaders();

    headers = headers.append('Content-Type', 'application/x-www-form-urlencoded')
    headers = headers.append('Authorization',
      'Basic ' + btoa(user.username + ':' + encodeURIComponent(user.password)));
    // 发起get请求并返回
    return this.httpClient.get<User>(`/user/login`, {headers})
      .pipe(tap(data => this.setCurrentLoginUser(data)));
  }

  initCurrentLoginUser(callback?: () => void) {
    setTimeout(() => {
      this.httpClient.get<User>('/user/currentLoginUser')
        .subscribe({
          next: (user: User) => {
            this.setCurrentLoginUser(user);
          }, error: () => {
            this.router.navigateByUrl('/login').then();
          }, complete: () => {
            if (callback) {
              callback();
            }
          }
        })
    })
  }

  logout(): Observable<void> {
    return this.httpClient.get<void>(`/user/logout`).pipe(map(() => {
      this.setCurrentLoginUser(null);
    }));
  }

  /**
   * 获取分页信息
   * @param param
   * @return Page<User>
   */
  @Action()
  pageDataAction(param: { page: number; size: number; name?: string }): Observable<Page<User>> {
    Assert.isNumber(param.size, 'size 类型不正确');
    Assert.isNumber(param.page, 'page 类型不正确');
    // 获取当前的状态
    const state = this.getState();
    // 保存httParam 信息
    state.httpParams = param;

    return this.httpClient.get<Page<User>>('/user/page', {params: param})
      .pipe(tap(data => {
        // 进行断言，数据不能为空
        Assert.isNotNullOrUndefined(data, '数据不能为空');

        state.pageData = data as Page<User>;
        // 更新最新数据
        this.next(state);
      }));
  }
}
