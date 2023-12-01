import {ComponentFixture, TestBed} from '@angular/core/testing';
import {PasswordChangeComponent} from './password-change.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ApiDemoModule} from "../../../api/api.demo.module";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {RouterTestingModule} from "@angular/router/testing";
import {UserService} from '../../../service/user.service';
import {UserServiceStub} from "../../../service/stub/user-service-stub";

describe('PasswordChangeComponent', () => {
  let component: PasswordChangeComponent;
  let fixture: ComponentFixture<PasswordChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PasswordChangeComponent],
      providers: [
        {
          provide: UserService, useClass: UserServiceStub
        }
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        ReactiveFormsModule,
        ApiDemoModule,
        // DynamicTestModule
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(PasswordChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
