import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {randomNumber} from "@yunzhi/utils";
import {Role} from "src/entity/role";
import {roles} from "./user-api";

/**
 * 角色mockApi
 */
export class RoleApi implements MockApiInterface {
  getInjectors(): ApiInjector[] {
    return [
      {
        url: '/role/getAll',
        method: 'GET',
        result: (urlMatch: string[], options: RequestOptions) => {
          const param = options.params as HttpParams;
          const name = param.get('name') ? param.get('name') : '';
          return[
            {
              id: 1,
              name: 'role_admin',
              weight: 5,
            },
            {
              id: 2,
              name: 'role_old_user',
              weight: 3,
            },
            {
              id: 3,
              name: 'role_user',
              weight: 2,
            },
          ] as Role[];
        }
      }
    ]
  }

  getRoles(size: number, name?: string): Role[] {
    const rs = new Array<Role>();

    for (let i = 0; i < size; i++) {
      const role = {
        id: i,
        name: roles[i],
        weight: randomNumber(10),
      } as Role;
      rs.push(role);
    }
    return rs;
  }
}
