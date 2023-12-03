import {Component, OnInit} from '@angular/core';
import {RankService} from "../../../service/rank-service";
import {ActivatedRoute} from "@angular/router";
import {filter, map} from "rxjs";
import {Rank} from "../../../entity/rank";

/**
 * 成员具体总排名情况组件
 */
@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css']
})
export class DetailComponent implements OnInit{
  rank: Rank;

  constructor(private route: ActivatedRoute,
              private rankService: RankService) {
  }

  ngOnInit(): void {
    this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
      .subscribe(id => {
        this.rankService.getById(id)
          .subscribe(data => {
            this.rank = data;
            console.log(data);
          })
      });
  }

}
