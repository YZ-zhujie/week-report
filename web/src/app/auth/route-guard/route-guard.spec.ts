import { RouteGuard } from './route-guard';
import {TestBed} from "@angular/core/testing";
import {RouterTestingModule} from "@angular/router/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('RouteGuard', () => {
  let routeGuard: RouteGuard;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ]
    });
    routeGuard = TestBed.inject(RouteGuard)
  });
  it('should create an instance', () => {
    expect(routeGuard).toBeTruthy();
  });
});
