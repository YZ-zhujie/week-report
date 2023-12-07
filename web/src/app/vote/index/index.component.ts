import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../share/component/base-component";
import {Page} from "@yunzhi/ng-common";
import {User} from "../../../entity/user";
import {environment} from "../../../environments/environment";
import {FormControl, FormGroup} from "@angular/forms";
import {VoteService} from "../../../service/vote-service";
import {UserService} from "../../../service/user.service";
import {filter, takeUntil} from "rxjs";
import {Vote} from "../../../entity/vote";
import {Assert} from "@yunzhi/utils";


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
  currentUser: User;

  param = {
    page: 0, size: environment.size, name: ''
  };

  formGroup = new FormGroup({
    name: new FormControl<string>('')
  });

  constructor(private voteService: VoteService,
              private userService: UserService) {
    super();
  }

  ngOnInit(): void {
    this.userService.getCurrentLoginUser$().subscribe(user => {
      Assert.isNotNullOrUndefined(user, '当前登录用户不能为空');
      this.currentUser = user;
      this.fetchVote();
    });

    this.initData();
  }

  /**
   * 根据页数进行查询
   */
  onChangePage(page: number): void {
    this.param.page = page;
    this.fetchVote();
  }

  /**
   * 根据大小进行查询
   */
  onChangeSize(size: number): void {
    this.param.size = size;
    this.fetchVote();
  }

  /**
   * 根据名字进行查询
   */
  onQuery(): void {
    this.param.name = this.formGroup.get('name').value;
    this.fetchVote();
  }

  /**
   * 请求Page<Project>数据
   */
  reload(): void {
    this.voteService.pageDataAction(this.param);
  }

  /**
   * 获取当前登陆用户的数据
   */
  reloadCurrentUserVote() {
    this.voteService.getVoteById(this.currentUser?.id, this.param);
  }

  /**
   * 当前登录用户若是管理员或老用户则显示所有的投票记录 否则根据用户id请求用户自己的投票记录
   */
  fetchVote() {
    if (this.currentUser?.role?.name === 'role_admin' || this.currentUser?.role?.name === 'role_old_user') {
      this.reload();
    } else {
      this.reloadCurrentUserVote();
    }
  }

  /**
   * 状态管理中订阅数据
   */
  initData() {
    this.voteService.select(VoteService.pageData).pipe(filter(v => !!v), takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
  }
}
