import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Route} from "@angular/router";
import {filter, map} from "rxjs";
import {WeekReportService} from "../../../../service/week-report.service";
import {WeekReport} from "../../../../entity/week-report";
import {environment} from "../../../../environments/environment";
import {Page} from "@yunzhi/ng-common";

/**
 * 周汇报详情的index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{

  weekReport: WeekReport;
  pageData = new Page<WeekReport>();
  id: number;
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  constructor(private route: ActivatedRoute,
              private weekReportService: WeekReportService) {
    super();
  }

  ngOnInit(): void {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
        this.id = id;
        this.reload();
      });
  }

  reload(): void {
    this.weekReportService.getContext(this.id, this.param);
  }

}
