import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {FormControl, Validators} from "@angular/forms";
import {WeekReport} from "../../../entity/week-report";
import {WeekReportService} from "../../../service/week-report.service";
import {CommonService} from "../../../service/common-service";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent extends BaseComponent implements OnInit{

  reportTime  = new FormControl<number>(null, Validators.required);

  // disabledDate = (reportTime: Date): boolean => reportTime.getTime() < (new Date().getTime() - 24*60*60*1000)


  constructor(private route: ActivatedRoute,
              private router: Router,
              private weekReportService: WeekReportService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    const weekReport = {} as WeekReport;
    weekReport.reportTime = this.reportTime.value;
    this.weekReportService.addAction(weekReport).subscribe({
      next: () => {
        this.commonService.success(() => {
          this.onClose();
        }, '创建成功');
      }, error: (err) => {
        this.commonService.error(() => {
          this.onClose();
        }, "", "创建失败", err);
      }
    });
  }
}
