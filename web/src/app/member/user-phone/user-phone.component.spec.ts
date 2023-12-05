import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserPhoneComponent } from './user-phone.component';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('UserPhoneComponent', () => {
  let component: UserPhoneComponent;
  let fixture: ComponentFixture<UserPhoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserPhoneComponent ],
      imports: [
        HttpClientTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserPhoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
