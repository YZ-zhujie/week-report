import { VoteService } from './vote-service';
import {TestBed} from "@angular/core/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {RoleService} from "./role.service";
import {RouterTestingModule} from "@angular/router/testing";

describe('VoteService', () => {
  let service: VoteService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        RouterTestingModule
      ]
    });
    service = TestBed.inject(VoteService);
  });

  it('should create an instance', () => {
    expect(service).toBeTruthy();
  });
});
