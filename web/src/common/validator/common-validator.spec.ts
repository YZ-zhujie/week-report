import {TestBed} from "@angular/core/testing";
import {CommonValidator} from "./common-validator";
import {HttpClientTestingModule} from "@angular/common/http/testing";
import {FormControl, ReactiveFormsModule} from '@angular/forms';

/**
 * 验证器测试
 */
describe('common-validator', () => {
  let service: CommonValidator;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule
      ],
      providers: [
      ],
      teardown: {
        destroyAfterEach: false
      }
    });
    service = TestBed.inject(CommonValidator);
  });
  it('CommonValidator', () => {

  });
});
