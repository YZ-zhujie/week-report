import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";

/**
 * 对本周汇报进行投票组件
 */
@Component({
  selector: 'app-vote',
  templateUrl: './vote.component.html',
  styleUrls: ['./vote.component.css']
})
export class VoteComponent implements OnInit{

  constructor(private router: Router,
              private route: ActivatedRoute) {
  }

  ngOnInit(): void {
  }

  onClose(): void{
    this.router.navigate(['../'], {relativeTo: this.route});
  }
}
