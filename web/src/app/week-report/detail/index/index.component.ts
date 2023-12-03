import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute} from "@angular/router";
import {filter, map} from "rxjs";
import {WeekReportService, WeekReportStatus} from "../../../../service/week-report.service";
import {Context} from "../../../../entity/context";
import transformJavaScript
  from "@angular-devkit/build-angular/src/builders/browser-esbuild/javascript-transformer-worker";

/**
 * 内容index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {

  contexts: Context[];
  weekReportId: number;

  // weekReport: WeekReport;

  // 用分页获取详细内容
  // pageData = new Page<WeekReport>();
  // id: number;
  // param = {
  //   page: 0,
  //   size: environment.size,
  //   name: ''
  // };

  constructor(private route: ActivatedRoute,
              private weekReportService: WeekReportService) {
    super();
  }

  ngOnInit(): void {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
        this.weekReportService.getContextById(id)
          .subscribe(data => {
            this.contexts = data;
            console.log('fan', data);
          });
      });

    this.weekReportService.select(WeekReportService.getContextById)
      .subscribe(data => {
        this.contexts = data;
      });

  }

  // reload(): void {
  //   this.weekReportService.getContext(this.id, this.param);
  // }
  
  OgCreateRanking() {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
          this.weekReportId = id;
        }
      );
    console.log(this.weekReportId);
    this.weekReportService.createRankingAction(this.weekReportId)
  }
}
