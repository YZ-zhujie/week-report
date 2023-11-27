import {DomSanitizer, SafeHtml} from "@angular/platform-browser";
import {Pipe, PipeTransform} from "@angular/core";

/**
 * 随机选人管道
 */
@Pipe({
  name: 'trueOrFalse'
})
export class RandomSelectPipe implements PipeTransform{
  constructor(private sanitizer: DomSanitizer) {
  }

  transform(value: boolean): SafeHtml {
    return value ? '是' : '否';
  }
}
