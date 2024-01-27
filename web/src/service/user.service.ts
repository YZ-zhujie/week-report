import {Injectable} from '@angular/core';
import {HttpClient, HttpEvent, HttpHeaders, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {from, map, Observable, ReplaySubject, tap} from "rxjs";
import {User} from "../entity/user";
import {Action, Store} from "@tethys/store";
import {Page} from "@yunzhi/ng-common";
import {Assert} from '@yunzhi/utils';
import {Role} from "../entity/role";
import * as _ from "lodash";
import {CommonService} from "./common-service";
import {Row, Worksheet} from 'exceljs';

const ExcelJS = require('exceljs');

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

  static getById(status: UserStatus): User {
    return status.getById;
  }

  constructor(private httpClient: HttpClient,
              private router: Router,
              private commonService: CommonService) {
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

  @Action()
  addAction(user: {name: string, username: string, contactPhone: string, role: Role}): Observable<User> {
    Assert.isNotNullOrUndefined(user.name);
    Assert.isNotNullOrUndefined(user.username);
    Assert.isNotNullOrUndefined(user.contactPhone);
    Assert.isNotNullOrUndefined(user.role);

    user = user as User;
    return this.httpClient.post<User>('/user', user).pipe(tap(value => {
      const state = this.getState();
      state.pageData.content.unshift(value as User);

      this.next(state);
    }));
  }

  resetPassword(id: number): Observable<string> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.put<string>(`/user/resetPassword/${id}`, {})
  }

  @Action()
  getById(id: number): Observable<User> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.get<User>(`/user/${id}`).pipe(tap(data => {
      const state = this.getState();
      state.getById = data as User;
      this.next(state);
    }))
  }


  @Action()
  updateAction(id: number, user: {name: string, username: string, contactPhone: string, role: Role}): Observable<User> {
    Assert.isNumber(id, 'id类型不正确');
    Assert.isNotNullOrUndefined(user.name);
    Assert.isNotNullOrUndefined(user.username);
    Assert.isNotNullOrUndefined(user.contactPhone);
    Assert.isNotNullOrUndefined(user.role);

    user = user as User;
    return this.httpClient.put<User>(`/user/${id}`, user).pipe(tap(value => {
      const state = this.getState();
      user = _.find(state.pageData.content, {id}) as User;
      if (user) {
        user.name = value.name;
        user.role = value.role;
        user.name = value.name;
      }

      this.next(state);
      this.pageDataAction(state.httpParams);
    }));
  }

  @Action()
  deleteAction(id: number): Observable<void> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.delete<void>(`/user/${id}`).pipe(tap(() => {
      const state = this.getState();
      state.pageData.content = state.pageData.content.filter(user => user.id !== id);
      this.next(state);

      this.pageDataAction(state.httpParams);
    }));
  }

  @Action()
  changeState(id: number): Observable<boolean> {
    Assert.isNumber(id, 'id类型不正确');

    return this.httpClient.put<boolean>(`/user/changeStatus/${id}`, {}).pipe(tap(v => {
      const state = this.getState();
       state.pageData.content.forEach((value => {
        if (value.id === id) {
          value.status = v;
        }
      }))

      this.next(state);
      this.pageDataAction(state.httpParams);
    }));
  }
  
  /**
   * 获取冻结的用户
   */
  getFrozen():Observable<User[]> {
    return this.httpClient.get<User[]>(`/user/getFrozen`);
  }
  
  /**
   * 获取电话号码
   * @param id
   */
  @Action()
  getPhone(id: number): Observable<string> {
    return this.httpClient.get<string>(`/user/getPhone/${id}`).pipe(
      tap(phone => {
        const state = this.snapshot;
        if (state.pageData.content) {
          state.pageData.content.forEach(user => {
            if (user.id === id) {
              user.contactPhone = phone;
            }
            this.next(state);
          });
        }
      })
    );
  }

  @Action()
  getAll(name?: string): Observable<User[]>{
    return this.httpClient.get<User[]>('/user/getAll', {params: {name}});
  }

  /**
   * @param newPassword 新密码
   * @param oldPassword 旧密码
   */
  updatePassword(newPassword: string, oldPassword: string): Observable<void> {
    return this.httpClient.put<void>('/user/updatePassword', {oldPassword, newPassword});
  }

  /**
   * 校验密码是否正确
   * @param oldPassword 密码
   */
  checkPasswordIsRight(oldPassword: string): Observable<boolean> {
    const param = new HttpParams().set('oldPassword', oldPassword);
    return this.httpClient.get<boolean>('/user/checkPasswordIsRight', {params: param});
  }

  /**
   * 根据id获取手机号
   *
   * @param id
   * @return contactPhone
   */
  getContactPhone(id: number): Observable<string> {
    Assert.isNumber(id, 'id类型不正确');
    return this.httpClient.get<string>(`/user/contactPhone/${id}`);
  }

  contactPhoneExist(contactPhone: string): Observable<boolean> {
    Assert.isString(contactPhone, 'contactPhone类型不正确');
    return this.httpClient.get<boolean>("/user/contactPhoneExist", {params: {contactPhone}})
  }

  existsByUsername(username: string): Observable<boolean> {
    Assert.isString(username, 'username类型不正确');
    return this.httpClient.get<boolean>("/user/usernameExist", {params: {username}})
  }

  import(file: File): Observable<HttpEvent<object>> {
    return new Observable<HttpEvent<object>>(subscriber => {
      const workbook = new ExcelJS.Workbook();
      file.arrayBuffer().then((fileBuffer: ArrayBuffer) => {
        from(workbook.xlsx.load(fileBuffer)).subscribe({
          next: () => {
            if (workbook.worksheets.length === 0) {
              this.commonService.error(() => {
                subscriber.error();
              }, '上传的EXCEL未检测到工作薄', '校验错误');
            }
            const worksheet = workbook.getWorksheet() as Worksheet;
            const users = [] as User[];
            let index = 2;
            let nameIndex = index++;
            let usernameIndex = index++;
            let contactPhoneIndex = index++;

            worksheet.eachRow((row: Row, index: number ) => {
              if (Number.isNaN(Number.parseInt(row.getCell(1).text))) {
                return ;
              } else {
                const user = {
                  name: row.getCell(nameIndex).text,
                  contactPhone: row.getCell(contactPhoneIndex).text,
                  username: row.getCell(usernameIndex).text,
                } as User;
                users.push(user);
              }
            });
            this.httpClient.post(`/user/batchSave`, users.filter(v => !!v.name), {reportProgress: true, observe: 'events'}).subscribe({
              next: value => subscriber.next(value),
              complete: () => subscriber.complete()
            })
          }
        })
      })
    })
  }
}
