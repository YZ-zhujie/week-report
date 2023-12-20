import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {WeekReportService} from "../../../../service/week-report.service";
import {filter, takeUntil} from "rxjs";
import {BaseComponent} from "../../../../share/component/base-component";
import {Context} from "../../../../entity/context";
import {FormControl, FormGroup} from "@angular/forms";
import {CommonService} from "../../../../service/common-service";
import {CommonValidator} from "../../../../common/validator/common-validator";

/**
 * 随机选人参与本周汇报组件
 */
@Component({
  selector: 'app-random-selection',
  templateUrl: './random-selection.component.html',
  styleUrls: ['./random-selection.component.css']
})
export class RandomSelectionComponent extends BaseComponent implements OnInit {
  
  //全部的，没有包括请假以及参加汇报的
  contexts: Context[];
  showYzModal = false;
  rolesMember: Context[];
  //请假的
  attendMember: Context[];
  newMember: Context[];
  
  weekReportId: number;
  
  formGroup: FormGroup;
  
  
  constructor(private router: Router,
              private route: ActivatedRoute,
              private weekReportService: WeekReportService,
              private commonService: CommonService,
              private commonValidator: CommonValidator) {
    super();
  }
  
  ngOnInit(): void {
    const parentRoute = this.route.parent; // 获取父级路由
    parentRoute?.params.subscribe(params => {
      this.weekReportId = params['id']; // 获取父级路由中的 id 参数
    });
    
    this.weekReportService.select(WeekReportService.getContextById)
      .pipe(filter(v => !!v), takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (contexts) => {
          if (contexts) {
            this.contexts = contexts.filter((value => value.attend === true && value.random === false));
            this.attendMember = contexts.filter((value => value.attend === false));
            this.newMember = this.contexts.filter((value => value.user.role.id === 3));
            
            this.formGroup = new FormGroup({
              numbers: new FormControl<number>(null, this.commonValidator.exactSizeValidator(this.contexts.length))
            });
          }
        }
      });
  }
  
  onSubmit() {
    this.weekReportService.updateContextAction(this.weekReportId, this.rolesMember.map((v => v.user.id)))
      .subscribe({
        next: () => {
          this.commonService.success(() => {
            this.onClose();
          }, '选人成功');
        }, error: () => {
          this.commonService.error(() => {
            this.onClose();
          }, '选人失败');
        }
      });
  }
  
  onClose(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
  
  /**
   * 抽查人数
   */
  spotCheck() {
    this.rolesMember = this.getRandomSelection(this.formGroup.get("numbers").value, this.contexts);
    this.showYzModal = true;
  }
  
  /**
   *
   */
  getRandomSelection(number: number, contexts: Context[]) {
    if (contexts.length < number) {
      this.commonService.error(() => {
      }, '超过最大人数, 请重新选择');
      throw new Error('选取的人数超过最大人数');
    }
    
    // 洗牌算法（Fisher-Yates）来打乱数组
    for (let i = contexts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [contexts[i], contexts[j]] = [contexts[j], contexts[i]];
    }
    return contexts.slice(0, number);
  }
  
  // RoleValueChange() {
  //   this.formGroup.valueChanges.subscribe(v => {
  //     if (this.formGroup.get('roles').value) {
  //       this.rolesMember = this.contexts.filter((value => {
  //         return this.formGroup.get('roles').value.some(role => role.id === value.user.role.id);
  //       }));
  //     } else {
  //       this.rolesMember = this.contexts;
  //     }
  //   });
  // }
  
}
