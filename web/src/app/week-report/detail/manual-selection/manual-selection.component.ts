import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {WeekReportService} from "../../../../service/week-report.service";
import {CommonService} from "../../../../service/common-service";
import {FormControl, FormGroup} from "@angular/forms";
import {User} from "../../../../entity/user";
import {UserService} from "../../../../service/user.service";
import {Assert} from "@yunzhi/utils";

@Component({
  selector: 'app-manual-selection',
  templateUrl: './manual-selection.component.html',
  styleUrls: ['./manual-selection.component.css']
})
export class ManualSelectionComponent extends BaseComponent implements OnInit {

  weekReportId: number;
  users: User[];

  formGroup = new FormGroup({
    members: new FormControl<User[]>(null)
  });

  constructor(private router: Router,
              private route: ActivatedRoute,
              private commonService: CommonService,
              private weekReportService: WeekReportService) {
    super();
  }

  ngOnInit() {
    const parentRoute = this.route.parent; // 获取父级路由
    parentRoute?.params.subscribe(params => {
      this.weekReportId = params['id']; // 获取父级路由中的 id 参数
    });

    this.weekReportService.select(WeekReportService.getContextById).subscribe(v => {
      if (v) {
        this.users = v.filter(value => value.user.status).map(value => value.user);
      }
    });
  }

  onClose(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    const members = this.formGroup.value.members as User[];

    this.weekReportService.updateContextAction(this.weekReportId, members.map(v => v.id))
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
      })
  }
}
