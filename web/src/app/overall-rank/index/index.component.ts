import {Component, OnInit} from '@angular/core';
import {Page} from "@yunzhi/ng-common";
import {Vote} from "../../../entity/vote";
import {environment} from "../../../environments/environment";
import {FormControl, FormGroup} from "@angular/forms";
import {VoteService} from "../../../service/vote-service";
import {CommonService} from "../../../service/common-service";
import {takeUntil} from "rxjs";
import {BaseComponent} from "../../../share/component/base-component";
import {RankService} from "../../../service/rank-service";
import {Rank} from "../../../entity/rank";

/**
 * 总排名的index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  pageData: Page<Rank> = new Page<Rank>();

  param = {
    page: 0, size: environment.size, name: ''
  };

  formGroup = new FormGroup({
    name: new FormControl<string>('')
  });

  constructor(private rankService: RankService,
              private commonService: CommonService) {
    super();
  }
  ngOnInit(): void {
    this.reload();
    this.rankService.select(RankService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
  }

  /**
   * 请求Page<Project>数据
   */
  reload(): void {
    this.rankService.pageDataAction(this.param);
  }

  /**
   * 根据页数进行查询
   */
  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  /**
   * 根据大小进行查询
   */
  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }
}
