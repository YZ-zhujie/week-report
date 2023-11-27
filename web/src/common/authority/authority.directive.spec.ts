import {AuthorityDirective} from './authority.directive';
import {ComponentFixture, TestBed} from "@angular/core/testing";
import {UserService} from "../../service/user.service";
import {UserServiceStub} from "../../service/stub/user-service-stub";
import {Component} from "@angular/core";

@Component({
  template: `
    <div *appAuthority="authority">Visible</div>`
})
class TestComponent {
  authority = 'role_admin';
}

describe('AuthorityDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let userService: UserServiceStub;
  let component: TestComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [
        AuthorityDirective, TestComponent
      ],
      providers: [[{provide: UserService, useClass: UserServiceStub}]
      ]
    });

    fixture = TestBed.createComponent(TestComponent);
    userService = TestBed.inject(UserService);
  })

  it('含权限显示', () => {
    component = fixture.componentInstance;
    component.authority = 'role_admin';
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(fixture.debugElement.nativeElement.textContent).toContain('Visible');
    });
  });


  it('不含权限显示', () => {
    component = fixture.componentInstance;
    component.authority = 'role';
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(fixture.debugElement.nativeElement.textContent).not.toContain('Visible');
    });
  });
});
