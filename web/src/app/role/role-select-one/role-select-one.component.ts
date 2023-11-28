import {Component, forwardRef, OnInit} from '@angular/core';
import {roles} from "../../../api/user-api";
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {Role} from "../../../entity/role";
import {RoleService} from "../../../service/role.service";

@Component({
  selector: 'app-role-select-one',
  templateUrl: './role-select-one.component.html',
  styleUrls: ['./role-select-one.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => RoleSelectOneComponent)
    }
  ]
})
export class RoleSelectOneComponent implements OnInit, ControlValueAccessor {

  roles: Role[];

  roleSelect = new FormControl<Role>(null);

  constructor(private roleService: RoleService) {
  }

  ngOnInit(): void {
    this.roleService.getAll().subscribe((value => {
      this.roles = value as Role[];
    }));
  }

  writeValue(role: Role): void {
    if (role === null) {
      return;
    }

    this.roleSelect.setValue(role);
  }

  registerOnChange(fn: (role: Role) => void): void {
    this.roleSelect.valueChanges.subscribe((data => {
      fn(data);
    }));
  }

  /**
   * 比较是否一值
   *
   * @param t1
   * @param t2
   */
  compareFn(t1: { id: number }, t2: { id: number }): boolean {
    return t1 && t2 ? t1.id === t2.id : t1 === t2;
  }

  registerOnTouched(fn: any): void {
  }

  setDisabledState?(isDisabled: boolean): void {
  }
}
