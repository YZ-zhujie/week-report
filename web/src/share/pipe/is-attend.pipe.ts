
import {DomSanitizer, SafeHtml} from "@angular/platform-browser";
import {Pipe, PipeTransform} from "@angular/core";

/**
 * 随机选人管道
 */
@Pipe({
  name: 'isAttend'
})
export class IsAttendPipe implements PipeTransform{

  constructor(private sanitizer: DomSanitizer) {

  }
  transform(value: boolean): SafeHtml {
    let textStyle = '';
    let text = '';

    if(value) {
      textStyle = 'badge badge-primary mt-1';
      text = '正常';
    } else {
      textStyle = 'badge badge-danger mt-1';
      text = '请假';
    }

    const html = `<span class="${textStyle}">${text}</span>`;
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
