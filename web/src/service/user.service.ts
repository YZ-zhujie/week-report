import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {map, Observable, ReplaySubject, tap} from "rxjs";
import {User} from "../entity/user";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClient: HttpClient,
              private router: Router) {
    if (!this.router.url.startsWith(`/login`)) {
      this.initCurrentLoginUser();
    }
  }

  currentLoginUser$ = new ReplaySubject<User>(1);

  setCurrentLoginUser(user: User): void {
    this.currentLoginUser$.next(user);
  }

  getCurrentLoginUser$(): Observable<User> {
    return this.currentLoginUser$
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
}
