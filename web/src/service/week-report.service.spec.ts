import { TestBed } from '@angular/core/testing';
import { WeekReportService } from './week-report.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('WeekReportService', () => {
  let service: WeekReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(WeekReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
