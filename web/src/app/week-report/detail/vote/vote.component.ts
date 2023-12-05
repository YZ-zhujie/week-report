import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {VoteService} from "../../../../service/vote-service";
import {CommonService} from "../../../../service/common-service";
import {FormBuilder, FormGroup} from "@angular/forms";
import {User} from "../../../../entity/user";
import {WeekReportService} from "../../../../service/week-report.service";

/**
 * 对本周汇报进行投票组件
 */
@Component({
  selector: 'app-vote',
  templateUrl: './vote.component.html',
  styleUrls: ['./vote.component.css']
})
export class VoteComponent implements OnInit {
  users: User[];
  abc: User[];
  form: FormGroup;
  weekReportId: number;
  isVote = false;

  constructor(private router: Router,
              private route: ActivatedRoute,
              private weekReportService: WeekReportService,
              private voteService: VoteService,
              private commonService: CommonService,
              private fb: FormBuilder) {
  }

  ngOnInit(): void {
    const parentRoute = this.route.parent; // 获取父级路由
    parentRoute?.params.subscribe(params => {
      this.weekReportId = params['id']; // 获取父级路由中的 id 参数
    });

    this.weekReportService.getContextUsers(this.weekReportId)
      .subscribe(users => {
        if (users) {
          this.users = users;
          this.abc = users;
          this.form = this.createGroup();
          this.form.valueChanges.subscribe(v => {

            let idsToFilter: number[] = [];
            // 遍历 v 的属性，如果属性值不为 null，则将其 id 加入数组
            for (const key in v) {
              if (v[key] !== null && v[key].id !== undefined) {
                idsToFilter.push(v[key].id);
              }
            }

            // 过滤掉与 idsToFilter 中任何一个 id 相同的元素
            this.abc = this.users.filter(user => !idsToFilter.includes(user.id));
          })
        }
      });
  }

  createGroup() {
    const group = this.fb.group({});
    for (let i = 1; i <= this.users.length; i++) {
      group.addControl(`${i}`, this.fb.control<User>(null))
    }
    return group;
  }

  onClose(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    //过滤出用户的id
    const userIds = [];
    for (let i = 0; i < this.users.length; i++) {
      userIds[i] = this.form.get(`${i + 1}`)?.value?.id;
    }

    this.weekReportService.updateVoteAction(this.weekReportId, userIds)
      .subscribe({
        next: (data) => {
          if (data) {
            this.commonService.error(() => {
              this.onClose();
            }, '投票失败，你已投过票或者投票已截止');
          }
          else {
            this.commonService.success(() => {
              this.onClose();
            }, '投票成功');
          }
          
        },
        error: () => {
          this.commonService.error(() => {
            this.onClose();
          }, '投票失败');
        }
      })
  }

  onUserSelected($event: string) {
    this.abc = this.users.filter(u => u.id.toString() !== $event);
  }
}
