import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {WeekReportService} from "../../../../service/week-report.service";
import {filter, map, skip, takeUntil} from "rxjs";
import {BaseComponent} from "../../../../share/component/base-component";
import {Context} from "../../../../entity/context";
import {FormControl, FormGroup} from "@angular/forms";
import {Role} from "../../../../entity/role";
import {CommonService} from "../../../../service/common-service";

/**
 * 随机选人参与本周汇报组件
 */
@Component({
  selector: 'app-random-selection',
  templateUrl: './random-selection.component.html',
  styleUrls: ['./random-selection.component.css']
})
export class RandomSelectionComponent extends BaseComponent implements OnInit {
  
  contexts: Context[];
  showYzModal = false;
  rolesMember: Context[];
  oldMember: Context[];
  newMember: Context[];
  
  weekReportId: number;
  
  formGroup = new FormGroup({
    roles: new FormControl<Array<Role>>(null),
    numbers: new FormControl<number>(null)
  });
  
  
  constructor(private router: Router,
              private route: ActivatedRoute,
              private weekReportService: WeekReportService,
              private commonService: CommonService
             ) {
    super();
  }

  ngOnInit(): void {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
          this.weekReportId = id;
          this.weekReportService.getById(id);
        }
      );
    
    this.weekReportService.select(WeekReportService.getContextById)
      .pipe(skip(1), takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (contexts) => {
          if (contexts) {
            this.contexts = contexts.filter((value => value.user.role.id !== 1));
            this.oldMember = this.contexts.filter((value => value.user.role.id === 2));
            this.newMember = this.contexts.filter((value => value.user.role.id === 3));
          }
        }
      });
    
    this.formGroup.valueChanges.subscribe(v => {
      if (this.formGroup.get('roles').value) {
        this.rolesMember = this.contexts.filter((value => {
          return this.formGroup.get('roles').value.some(role => role.id === value.user.role.id);
        }));
      }
      else {
        this.rolesMember = this.contexts;
      }
    })
  }

  onClose(): void{
    this.router.navigate(['../'], {relativeTo: this.route});
  }
  
  /**
   * 抽查人数
   */
  spotCheck() {
    this.rolesMember = this.getRandomSelection(this.formGroup.get("numbers").value,this.contexts);
    console.log('触发提交', this.rolesMember);
    this.showYzModal = true;
    
  }
  
  /**
   *
   */
  getRandomSelection(number: number, contexts: Context[]) {
    
    if (contexts.length < number) {
      throw new Error('选取的人数超过最大人数');
    }
    
    // 洗牌算法（Fisher-Yates）来打乱数组
    for (let i = contexts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [contexts[i], contexts[j]] = [contexts[j], contexts[i]];
    }
    return contexts.slice(0, number);
  }
  
  onSubmit() {
    let contextUserIds: string;
    /**
     * 这里是抽中人后，进行汇报，按理说是在后台进行，然后在去重新请求数据
     */
    this.rolesMember.forEach((value) => {
      if (value.hasOwnProperty('random')) {
        value.random = true;
      }
    });
    
    contextUserIds = this.rolesMember.map((v => v.user.id)).join(',');
    console.log('this.weekReportId', this.weekReportId,contextUserIds)
    this.weekReportService.updateContextAction(this.weekReportId, contextUserIds)
      .subscribe({
        next: () => {
          this.commonService.success(() => {
            this.onClose();
          }, '修改成功');
        },
        error: () => {
          this.commonService.error(() => {
            this.onClose();
          }, '修改失败');
        }
      })
    
  }
}
