import {Component, forwardRef, Input, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {User} from "../../../entity/user";
import {BehaviorSubject} from "rxjs";
import {UserService} from "../../../service/user.service";
import {EventEmitter} from "protractor";
import {Assert} from "@yunzhi/utils";


@Component({
  selector: 'app-member-select',
  templateUrl: './member-select.component.html',
  styleUrls: ['./member-select.component.css'],
  providers: [{
    provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => MemberSelectComponent)
  }]
})
export class MemberSelectComponent  implements OnInit, ControlValueAccessor{
  @Input()
  members: User[] = [];

  // @Output() userSelected = new EventEmitter();

  memberSelect = new FormControl<User>(null);
  searchOnChange = new BehaviorSubject<string>('');

  constructor(private userService: UserService) {
  }

  ngOnInit(): void {
    this.userService.getAll().subscribe(data => {
      Assert.isNotNullOrUndefined(data);
      
      this.members = data as User[];
    })
  }

  registerOnChange(fn: (user: User) => void): void {
    this.memberSelect.valueChanges.subscribe((data => {
      fn(data);
      // this.userSelected.emit(data.id.toString());
    }));
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(user: User): void {
    if (user === null) {
      return;
    }

    this.memberSelect.setValue(user);
  }

  onSearch(name: string): void {
    this.searchOnChange.next(name);
  }

  compareFn(t1: { id: number }, t2: { id: number }): boolean {
    return t1 && t2 ? t1.id === t2.id : t1 === t2;
  }
}
