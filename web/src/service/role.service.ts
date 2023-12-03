import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Role} from "../entity/role";

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor(private httpClient: HttpClient) {

  }

  getAll(): Observable<Role[]> {
    return this.httpClient.get<Role[]>('/role/getAll');
  }

  getExclusionAdmin() {
    return this.httpClient.get<Role[]>('/role/getExclusionAdmin');
  }
}
