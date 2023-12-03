import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, map} from "rxjs";
import {WeekReportService, WeekReportStatus} from "../../../../service/week-report.service";
import {Context} from "../../../../entity/context";
import {User} from "../../../../entity/user";
import {UserService} from "../../../../service/user.service";
import {CommonService} from "../../../../service/common-service";

/**
 * 内容index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {
  user: User;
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
              private router: Router,
              private weekReportService: WeekReportService,
              private userService: UserService,
              private commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().subscribe(user => {
      if(user) {
        this.user = user as User
      }
    });

    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
        this.weekReportId = id;
        this.weekReportService.getContextById(id)
          .subscribe(data => {
            this.contexts = data;
          });
      });

    this.weekReportService.select(WeekReportService.getContextById)
      .subscribe(data => {
        this.contexts = data;
      });
  }

  GeneratedRank(): void{
    this.commonService.confirm(() => {
      this.weekReportService.GenerateRank(this.weekReportId).subscribe({
          next: () => {
            this.commonService.success(() => {
            }, '删除成功');
          }
        }
      );
    }, '生成周排名及总排名');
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
