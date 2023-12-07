import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, map, skip, takeUntil, tap} from "rxjs";
import {ContextService} from "../../../../service/context-service";
import {Assert, randomString} from "@yunzhi/utils";
import {Context} from "../../../../entity/context";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import * as _ from "lodash";
import {CommonService} from "../../../../service/common-service";
import {WeekReportService} from "../../../../service/week-report.service";
import {UserService} from "../../../../service/user.service";
import {User} from "../../../../entity/user";

/**
 * 编辑汇报内容组件
 */
@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit {
  context: Context;
  formGroup: FormGroup;
  id: number;
  weekReportId: number;
  user1: User;

  key = {
    lastStudyPlan: 'lastStudyPlan',
    nextStudyPlan: 'nextStudyPlan',
    finishStatus: 'finishStatus'
  }
  private loadingDone = false;

  constructor(private router: Router,
              private route: ActivatedRoute,
              private contextService: ContextService,
              private weekReportService: WeekReportService,
              private commonService: CommonService,
              private userService: UserService) {
    super()
  }
  
  

  ngOnInit(): void {
   
    
    this.userService.getCurrentLoginUser$().subscribe((user) => {
      this.user1 = user;
    })
    
    this.getParentRoute();
    this.route.params.subscribe(params => {
      this.id = params['contextId'];
      this.contextService.getById(this.id).subscribe(data => {
        Assert.isNotNullOrUndefined(data, '返回的数据不能为空');
        this.context = data as Context;
        this.showView();
      });
    });
    this.initFormGroup();
    this.initDetail();
  }
  
  showView(): void {
    if (this.user1?.role?.name === 'role_user' && this.context.user.id !== this.user1.id) {
      this.commonService.error(() => {
        this.router.navigate(['../../'], {relativeTo: this.route})
      }, '无权限更改他人信息');
      this.ngOnDestroy$.complete();
    }
  }
  
  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmit() {
    const context = this.formGroup.value;
    const weekReportId = this.weekReportId;
    this.contextService.updateAction(this.id, { ...context, weekReportId}).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.reloadContext();
          this.onClose();
        }, '修改成功');
      },
      error: () => {
        this.commonService.error(() => {
          this.onClose();
        }, '修改失败');
      }
    });
  }

  /**
   * 初始化表单
   */
  initFormGroup(): void {
    this.formGroup = new FormGroup({
      lastStudyPlan: new FormControl<string>(''),
      nextStudyPlan: new FormControl<string>('', Validators.required),
      finishStatus: new FormControl<number>(null, [Validators.required, Validators.min(0), Validators.max(100)])
    });
  }

  /**
   * 初始化数据
   */
  initDetail(): void {
    this.contextService.select(ContextService.getById)
      .pipe(skip(1), takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (context) => {
          if (context) {
            this.context = _.cloneDeep(context);
            this.setFormGroup();
          }
        }
      });
  }

  setFormGroup(): void {
    this.formGroup.get(this.key.finishStatus).setValue(this.context.finishStatus);
    this.formGroup.get(this.key.lastStudyPlan).setValue(this.context.lastStudyPlan);
    this.formGroup.get(this.key.nextStudyPlan).setValue(this.context.nextStudyPlan);
    this.loadingDone = true;
  }

  /**
   * 重新拉取内容数据
   */
  reloadContext() {
    this.weekReportService.select(WeekReportService.getId).pipe(filter(v => !!v), takeUntil(this.ngOnDestroy$))
      .subscribe(v => {
        this.weekReportService.getContextById(v);
      });
  }

  /**
   * 获取父组件的id
   */
  getParentRoute() {
    const parentRoute = this.route.parent; // 获取父级路由
    parentRoute?.params.subscribe(params => {
      this.weekReportId = params['id']; // 获取父级路由中的 id 参数
    });
  }
}
