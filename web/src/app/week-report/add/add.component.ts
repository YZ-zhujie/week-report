import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {WeekReport} from "../../../entity/week-report";
import {WeekReportService} from "../../../service/week-report.service";
import {CommonService} from "../../../service/common-service";
import {Role} from "../../../entity/role";
import {WeekReportModel} from "../../model/week-report-model";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent extends BaseComponent implements OnInit{

  formGroup: FormGroup;

  constructor(private route: ActivatedRoute,
              private router: Router,
              private weekReportService: WeekReportService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.formGroup = new FormGroup({
      reportTime: new FormControl<number>(null, Validators.required),
      roles: new FormControl<Role[]>(null, Validators.required),
    });
    this.formGroup.valueChanges.subscribe(() => {
      console.log(this.formGroup);
    })
  }

  onClose() {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    const weekReportModel = {} as WeekReportModel;
    weekReportModel.reportTime = this.formGroup.get('reportTime').value;
    weekReportModel.roles = this.formGroup.get('roles').value;

    this.weekReportService.addAction(weekReportModel).subscribe({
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
