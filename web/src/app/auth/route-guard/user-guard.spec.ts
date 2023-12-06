import { UserGuard } from './user-guard';
import {TestBed} from "@angular/core/testing";
import {RouterTestingModule} from "@angular/router/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('UserGuard', () => {
  let userGuard: UserGuard;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule,HttpClientTestingModule]
    });
    
    userGuard = TestBed.inject(UserGuard);
  });
  it('should create an instance', () => {
    expect(userGuard).toBeTruthy();
  });
});
