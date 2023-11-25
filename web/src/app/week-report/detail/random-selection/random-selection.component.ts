import { Component } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";

/**
 * 随机选人参与本周汇报组件
 */
@Component({
  selector: 'app-random-selection',
  templateUrl: './random-selection.component.html',
  styleUrls: ['./random-selection.component.css']
})
export class RandomSelectionComponent {

  constructor(private router: Router,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {
  }

  onClose(): void{
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
