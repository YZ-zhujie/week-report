import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Route} from "@angular/router";
import {filter, map} from "rxjs";
import {WeekReportService} from "../../../../service/week-report.service";
import {Context} from "../../../../entity/context";

/**
 * 内容index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  
  contexts: Context[];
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
          })
      });
  }

}
