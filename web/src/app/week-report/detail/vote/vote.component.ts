import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {VoteService} from "../../../../service/vote-service";
import {CommonService} from "../../../../service/common-service";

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
              private route: ActivatedRoute,
              private voteService: VoteService,
              private commonService: CommonService) {
  }

  ngOnInit(): void {
  }

  onClose(): void{
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {

  }
}
