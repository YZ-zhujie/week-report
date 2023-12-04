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
    let textStyle = '';
    let text = '';

    if(value) {
      textStyle = 'badge badge-success mt-1';
      text = '是';
    } else {
      textStyle = 'badge badge-dark mt-1';
      text = '否';
    }

    const html = `<span class="${textStyle}">${text}</span>`;
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
