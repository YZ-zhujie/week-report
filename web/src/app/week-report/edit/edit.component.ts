import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {WeekReportService} from "../../../service/week-report.service";
import {CommonService} from "../../../service/common-service";
import {filter, map} from "rxjs";
import {WeekReport} from "../../../entity/week-report";

/**
 * 编辑周汇报组件
 */
@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit{
  reportTime = new FormControl<number>(null, Validators.required);
  private weekReport: WeekReport;
  id: number;

  formGroup: FormGroup = new FormGroup({
    reportTime: new FormControl<number>(null, Validators.required),
    name: new FormControl<string>('', Validators.required)
  });

  // disabledDate = (reportTime: Date): boolean => reportTime.getTime() < new Date().getTime();

  constructor(private route: ActivatedRoute,
              private router: Router,
              private weekReportService: WeekReportService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
        this.id = id;
        this.weekReportService.getById(id);
      }
    );
    this.initDetail();
  }

  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSubmit() {
    const weekReport = this.formGroup.value as WeekReport;

    console.log(weekReport, 'value');
    this.weekReportService.updateAction(this.id, weekReport).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '修改成功');
      }, error: () => {
        this.commonService.error(() => {
        }, '修改失败');
      }
    });
  }

  initDetail(): void {
    this.weekReportService.select(WeekReportService.getById)
      .pipe().subscribe({
      next: (weekReport) => {
        if (weekReport) {
          this.weekReport = weekReport;
          this.formGroup.get('reportTime')?.setValue(this.weekReport?.reportTime);
          this.formGroup.get('name')?.setValue(this.weekReport?.name);
        }
      }
    });
  }
}
