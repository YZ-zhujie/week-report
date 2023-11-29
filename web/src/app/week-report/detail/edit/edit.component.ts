import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, map, skip, takeUntil} from "rxjs";
import {ContextService} from "../../../../service/context-service";
import {Assert, randomString} from "@yunzhi/utils";
import {Context} from "../../../../entity/context";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import * as _ from "lodash";

/**
 * 编辑汇报内容组件
 */
@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit{
  context: Context;
  formGroup: FormGroup;


  key = {
    lastStudyPlan: 'lastStudyPlan',
    nextStudyPlan: 'nextStudyPlan',
    finishStatus: 'finishStatus'
  }
  private loadingDone = false;
  constructor(private router: Router,
              private route: ActivatedRoute,
              private contextService: ContextService) {
    super()
  }

    ngOnInit(): void {
    //   this.route.params.subscribe(params => {
    //     const id = params['contextId'];
    //   //   this.contextService.getById(id).subscribe(data => {
    //   //     Assert.isNotNullOrUndefined(data, '返回的数据不能为空');
    //   //
    //   //     this.context = data as Context;
    //   //     console.log(this.context)
    //   //   });
    //   // });
    //   // this.initFormGroup();
    //   // this.initDetail();
    // });
    }

  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  /**
   * 初始化表单
   */
  initFormGroup(): void {
    this.formGroup = new FormGroup({
      lastStudyPlan: new FormControl<string>('', Validators.required),
      nextStudyPlan: new FormControl<string>('', Validators.required),
      finishStatus: new FormControl<string>('')
    });
    console.log('111');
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
    console.log('2', this.formGroup.value)
  }
}
