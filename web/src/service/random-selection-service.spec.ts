import { RandomSelectionService } from './random-selection-service';
import {VoteService} from "./vote-service";
import {TestBed} from "@angular/core/testing";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {RouterTestingModule} from "@angular/router/testing";

describe('RandomSelectionService', () => {
  let service: RandomSelectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        RouterTestingModule
      ]
    });
    service = TestBed.inject(RandomSelectionService);
  });
  it('should create an instance', () => {
    expect(service).toBeTruthy();
  });
});
