import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {Page} from "@yunzhi/ng-common";
import {environment} from "../../../environments/environment";
import {FormControl, FormGroup} from "@angular/forms";
import {VoteService} from "../../../service/vote-service";
import {CommonService} from "../../../service/common-service";
import {takeUntil} from "rxjs";
import {RandomSelection} from "../../../entity/random-selection";
import {RandomSelectionService} from "../../../service/random-selection-service";

/**
 * 随机选人历史记录index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  pageData: Page<RandomSelection> = new Page<RandomSelection>();

  param = {
    page: 0, size: environment.size, name: ''
  };

  formGroup = new FormGroup({
    name: new FormControl<string>('')
  });

  constructor(private randomSelectionService: RandomSelectionService,
              private commonService: CommonService) {
    super();
  }
  ngOnInit(): void {
    this.reload();
    this.randomSelectionService.select(RandomSelectionService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
  }

  /**
   * 请求Page<Project>数据
   */
  reload(): void {
    this.randomSelectionService.pageDataAction(this.param);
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

  /**
   * 根据名字进行查询
   */
  onQuery(): void {
    this.param.name = this.formGroup.get('name').value;
    this.reload();
  }
}
