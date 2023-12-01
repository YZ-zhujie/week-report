import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {Page} from "@yunzhi/ng-common";
import {WeekReport} from "../../../entity/week-report";
import {environment} from "../../../environments/environment";
import {FormControl} from "@angular/forms";
import {WeekReportService} from "../../../service/week-report.service";
import {takeUntil} from "rxjs";
import {CommonService} from "../../../service/common-service";
import {UserService} from "../../../service/user.service";
import {User} from "../../../entity/user";

/**
 * 每周汇报的index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  user: User;
  pageData = new Page<WeekReport>();

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new FormControl<string>('');

  constructor(private weekReportService: WeekReportService,
              private commonService: CommonService,
              private userService: UserService) {
    super();
  }

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().subscribe(user => {
      if(user) {
        this.user = user as User
      }
    });

    this.weekReportService.select(WeekReportService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
    this.reload();
  }

  onDelete(name: string, id: number): void {
    this.commonService.confirm(() => {
      this.weekReportService.deleteAction(id).subscribe(() => {
        this.commonService.success(() => {
        }, '删除成功');
      }, error => {
        this.commonService.error(() => {
        }, '删除失败' + error)
      });
    }, '是否删除' + name + '创建的汇报');
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  onQuery(): void {
    this.param.name = this.name.value;
    this.reload();
  }

  reload(): void {
    this.weekReportService.pageAction(this.param);
  }
}
