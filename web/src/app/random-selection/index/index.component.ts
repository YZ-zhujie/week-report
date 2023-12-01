import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {Page} from "@yunzhi/ng-common";
import {environment} from "../../../environments/environment";
import {FormControl} from "@angular/forms";
import {takeUntil} from "rxjs";
import {RandomSelection} from "../../../entity/random-selection";
import {RandomSelectionService} from "../../../service/random-selection.service";

/**
 * 随机选人历史记录index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{
  
  pageData = new Page<RandomSelection>();
  
  param = {
    page: 0,
    size: environment.size,
    name: ''
  };
  
  name = new FormControl<string>('');
  
  constructor(private randomSelectionService: RandomSelectionService) {
    super();
  }
  
  ngOnInit(): void {
    this.randomSelectionService.select(RandomSelectionService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
    this.reload();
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
    this.randomSelectionService.pageAction(this.param);
  }
}
