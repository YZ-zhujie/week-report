import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserContactPhoneComponent } from './user-contact-phone.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {randomNumber} from "@yunzhi/utils";
import {UserServiceStub} from "../../../service/stub/user-service-stub";
import {UserService} from "../../../service/user.service";

describe('user => UserContactPhoneComponent', () => {
  let component: UserContactPhoneComponent;
  let fixture: ComponentFixture<UserContactPhoneComponent>;
  let userService: UserServiceStub;
  const user = {id: randomNumber(10), contactPhone: null, dirtyContactPhone: '1390***1231'} as { id: number; contactPhone: string; dirtyContactPhone: string };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserContactPhoneComponent ],
      providers: [
        {
          provide: UserService, useClass: UserServiceStub
        }
      ],
      imports: [
        HttpClientTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserContactPhoneComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    fixture.detectChanges();
  });

  it('userContactPhone', () => {
    fixture.detectChanges();
    fixture.autoDetectChanges();
  });
});
