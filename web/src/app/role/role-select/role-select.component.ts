import {Component, forwardRef, OnInit} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {Role} from "../../../entity/role";
import {BehaviorSubject} from "rxjs";
import {RoleService} from "../../../service/role.service";

/**
 * 角色select
 */
@Component({
  selector: 'app-role-select',
  templateUrl: './role-select.component.html',
  styleUrls: ['./role-select.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: forwardRef(() => RoleSelectComponent)
    }
  ]
})
export class RoleSelectComponent implements OnInit, ControlValueAccessor {
  
  roles: Role[];
  
  roleSelect = new FormControl<Role>(null);
  searchOnChange = new BehaviorSubject<string>('');
  
  constructor(private roleService: RoleService) {
  }
  
  ngOnInit(): void {
    this.searchOnChange.subscribe((name) => {
      this.roleService.getAll(name).subscribe((value => {
        this.roles = value as Role[];
        console.log('va',this.roles);
      }));
    });
  }
  
  writeValue(role: Role): void {
    if (role === null) {
      return;
    }
    
    this.roleSelect.setValue(role);
  }
  
  registerOnChange(fn: any): void {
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
  
  onSearch(name: string): void {
    this.searchOnChange.next(name);
  }
  
  registerOnTouched(fn: any): void {
  }
  
  setDisabledState?(isDisabled: boolean): void {
  }
}
