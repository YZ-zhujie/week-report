import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {Page} from "@yunzhi/ng-common";
import {User} from "../../../entity/user";
import {environment} from "../../../environments/environment";
import {FormControl, FormGroup} from "@angular/forms";
import {VoteService} from "../../../service/vote-service";
import {CommonService} from "../../../service/common-service";
import {UserService} from "../../../service/user.service";
import {takeUntil} from "rxjs";
import {Vote} from "../../../entity/vote";
import {WeekReportService} from "../../../service/week-report.service";
import {Assert} from "@yunzhi/utils";
import {unwrapFirst} from "codelyzer/util/function";


/**
 * 投票记录index组件
 */
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {
  pageData: Page<Vote> = new Page<Vote>();
  param = {
    page: 0, size: environment.size, name: ''
  };
  currentUser: User;
  formGroup = new FormGroup({
    name: new FormControl<string>('')
  });

  constructor(private voteService: VoteService,
              private commonService: CommonService,
              private weekReportService: WeekReportService,
              private userService: UserService) {
    super();
  }

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().subscribe(user => {
      Assert.isNotNullOrUndefined(user, '当前登录用户不能为空');
      this.currentUser = user;
      this.fetchVote();
    });

    this.voteService.select(VoteService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
  }

  /**
   * 请求Page<Project>数据
   */
  reload(): void {
    this.voteService.pageDataAction(this.param);
  }

  /**
   * 根据页数进行查询
   */
  onChangePage(page: number): void {
    this.param.page = page;
    if (this.currentUser?.role?.name === 'role_user') {
      this.fetchVote();
    } else {
      this.reload();
    }
  }

  /**
   * 根据大小进行查询
   */
  onChangeSize(size: number): void {
    this.param.size = size;
    if (this.currentUser?.role?.name === 'role_user') {
      this.fetchVote();
    } else {
      this.reload();
    }
  }

  /**
   * 根据名字进行查询
   */
  onQuery(): void {
    this.param.name = this.formGroup.get('name').value;
    this.reload();
  }

  reloadCurrentUserVote() {
    console.log(this.currentUser.id);
    this.voteService.getVoteById(this.currentUser?.id, this.param);
  }

  // 当前登录用户若是管理员或老用户则显示所有的投票记录 否则根据用户id请求用户自己的投票记录
  fetchVote() {
    if (this.currentUser.role.name === 'role_admin' || this.currentUser.role.name === 'role_old_user') {
      this.reload();
    } else {
      this.reloadCurrentUserVote();
    }
  }
}
