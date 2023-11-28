import {ApiInjector, MockApiInterface, RequestOptions} from "@yunzhi/ng-mock-api";
import {HttpParams} from "@angular/common/http";
import {randomBoolean, randomNumber, randomString} from "@yunzhi/utils";
import { Role } from "src/entity/role";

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
              name: '管理员',
              weight: 5,
            },
            {
              id: 2,
              name: '老生',
              weight: 3,
            },
            {
              id: 3,
              name: '新生',
              weight: 2,
            },
          ] as Role[];
        }
      }
    ]
  }
  
  getRoles(size: number, name?: string): Role[] {
    const roles = new Array<Role>();
    
    for (let i = 0; i < size; i++) {
      const role= {
        id: i,
        name: name ? randomString(name, 4) : randomString('', 4),
        weight: randomNumber(10),
      } as Role;
      roles.push(role);
    }
    return roles;
  }
}
