import { RankService } from './rank-service';
import {VoteService} from "./vote-service";
import {TestBed} from "@angular/core/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {RouterTestingModule} from "@angular/router/testing";

describe('RankService', () => {
  let service: RankService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        RouterTestingModule
      ]
    });
    service = TestBed.inject(RankService);
  });
  it('should create an instance', () => {
    expect(service).toBeTruthy();
  });
});
