import { TestBed } from '@angular/core/testing';

import { RandomSelectionService } from './random-selection.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('RandomSelectionService', () => {
  let service: RandomSelectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(RandomSelectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
