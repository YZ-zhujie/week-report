import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {VoteService} from "../../../../service/vote-service";
import {CommonService} from "../../../../service/common-service";
import {FormBuilder, FormGroup} from "@angular/forms";
import {User} from "../../../../entity/user";
import {WeekReportService} from "../../../../service/week-report.service";
import {forEach} from "lodash";

/**
 * 对本周汇报进行投票组件
 */
@Component({
  selector: 'app-vote',
  templateUrl: './vote.component.html',
  styleUrls: ['./vote.component.css']
})
export class VoteComponent implements OnInit{
  
  users: User[];
  abc: User[];
  
  form: FormGroup;
  weekReportId: number;
  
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
            let filteredUsers = this.users.filter(user => !idsToFilter.includes(user.id));
            this.abc = filteredUsers;
            
          })
        }
      });
    
    
  }
  
  createGroup() {
    console.log('this.users' , this.users, this.users.length);
    const group = this.fb.group({});
    
        for (let i= 1 ; i <= this.users.length; i++) {
        group.addControl(`${i}`, this.fb.control<User>(null))
      }
    console.log('group', group);
    return group;
  }

  onClose(): void{
    this.router.navigate(['../'], {relativeTo: this.route});
  }

  onSubmit() {
    console.log('发送', this.form.value);
  }
  
  onUserSelected($event: string) {
    this.abc = this.users.filter(u => u.id.toString() !== $event);
  }
}
