import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";

/**
 * 周汇报详情的index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit{

  constructor() {
    super();
  }

  ngOnInit(): void {
  }

}
