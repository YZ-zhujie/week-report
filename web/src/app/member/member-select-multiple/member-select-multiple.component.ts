import {Component, forwardRef, Input, OnInit} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {User} from "../../../entity/user";
import {BehaviorSubject} from "rxjs";
import {UserService} from "../../../service/user.service";

@Component({
  selector: 'app-member-select-multiple',
  templateUrl: './member-select-multiple.component.html',
  styleUrls: ['./member-select-multiple.component.css'],
  providers: [{
    provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => MemberSelectMultipleComponent)
  }]
})
export class MemberSelectMultipleComponent  implements OnInit, ControlValueAccessor{
  @Input()
  members: User[] = [];


  membersSelect = new FormControl<User[]>(null);
  searchOnChange = new BehaviorSubject<string>('');

  constructor(private userService: UserService) {
  }

  ngOnInit(): void {
    console.log(this.members, '进来类');
  }

  registerOnChange(fn: (users: User[]) => void): void {
    this.membersSelect.valueChanges.subscribe((data => {
      fn(data);
    }));
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(users: User[]): void {
    if (!Array.isArray(users)) {
      return;
    }

    this.membersSelect.setValue(users);
  }

  onSearch(name: string): void {
    this.searchOnChange.next(name);
  }

  compareFn(t1: { id: number }, t2: { id: number }): boolean {
    return t1 && t2 ? t1.id === t2.id : t1 === t2;
  }
}
