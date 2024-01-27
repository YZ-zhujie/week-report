import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {WeekReportService} from "../../../../service/week-report.service";
import {filter, takeUntil} from "rxjs";
import {BaseComponent} from "../../../../share/component/base-component";
import {Context} from "../../../../entity/context";
import {FormControl, FormGroup} from "@angular/forms";
import {CommonService} from "../../../../service/common-service";
import {CommonValidator} from "../../../../common/validator/common-validator";
import {User} from "../../../../entity/user";
import {RankService} from "../../../../service/rank-service";
import {Detail} from "../../../../entity/detail";
import {IndexComponent} from "../index/index.component";
import {UserService} from "../../../../service/user.service";

/**
 * 随机选人参与本周汇报组件
 */
@Component({
  selector: 'app-random-selection',
  templateUrl: './random-selection.component.html',
  styleUrls: ['./random-selection.component.css']
})
export class RandomSelectionComponent extends BaseComponent implements OnInit {

  //全部的，没有包括请假以及参加汇报的
  contexts: Context[];
  showYzModal = false;
  rolesMember: User[];
  //请假的
  attendMember: Context[];
  //冻结的
  frozenMember: User[];
  //最终的
  finallyMember = [] as User[];
  
  weekReportId: number;

  formGroup: FormGroup;
  
  //最新一次排名的信息
  ranDetail: Detail[];
  
  // 上一次汇报的内容
  lastMember: Context[];
  
  constructor(private router: Router,
              private route: ActivatedRoute,
              private weekReportService: WeekReportService,
              private rankService : RankService,
              private userService: UserService,
              private commonService: CommonService,
              private commonValidator: CommonValidator) {
    super();
  }

  ngOnInit(): void {
    const parentRoute = this.route.parent; // 获取父级路由
    parentRoute?.params.subscribe(params => {
      this.weekReportId = params['id']; // 获取父级路由中的 id 参数
      
      //获取到上次汇报的内容，并且过滤出在上次汇报中人员
      if (this.weekReportId && this.weekReportId !== 1) {
        this.onGetLastContextById();
      }
    });
    
    //获取冻结用户
    this.onGetFrozenMember();
    
    //获取最进排名的数据
    this.onGetTop1Rank();
    
    this.weekReportService.select(WeekReportService.getContextById)
      .pipe(filter(v => !!v), takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: (contexts) => {
          if (contexts) {
            this.contexts = contexts.filter((value => value.attend === true && value.random === false && value.user.status === true));
            this.attendMember = contexts.filter((value => value.attend === false));
            this.finallyMember.push(
              ...this.contexts.filter((context) => context.user !== undefined).map((context) => context.user
              )
            );
            this.formGroup = new FormGroup({
              numbers: new FormControl<number>(null, this.commonValidator.exactSizeValidator(this.contexts.length))
            });
          }
        }
      });
  }
  
  onSubmit() {
    this.weekReportService.updateContextAction(this.weekReportId, this.rolesMember.map((v => v.id)))
      .subscribe({
        next: () => {
          this.commonService.success(() => {
            this.onClose();
          }, '选人成功');
        }, error: () => {
          this.commonService.error(() => {
            this.onClose();
          }, '选人失败');
        }
      });
  }

  onClose(): void {
    this.router.navigate(['../'], {relativeTo: this.route});
  }
  
  /**
   * 冻结的成员
   */
  onGetFrozenMember() {
    this.userService.getFrozen().subscribe(value => {
      this.frozenMember = value;
    })
  }
  
  /**
   * 最进一次的排名信息
   */
  onGetTop1Rank() {
    this.rankService.getTop1Rank().subscribe(rank => {
      if (rank) {
        // 这里得到数据已经是排名好了数据，所有数据在最后一个的就是最后一名
        this.ranDetail = rank.detail;
        let length = this.ranDetail.length;
        // 这条数据肯定是最后一名，现在就是找出相同最后一名的。
        let detail1 = this.ranDetail[length - 1];
        let detail2 = this.ranDetail[length - 1];
        
        do {
          length -= 1;
          detail2 = this.ranDetail[length];
          if (detail1.rank === detail2.rank) {
            this.finallyMember.push(detail2.user);
            this.finallyMember.push(detail2.user);
          } else {
            break;
          }
        } while (detail1.rank === detail2.rank)
      }
    });
  }
  
  //上一次汇报内容
  onGetLastContextById() {
    this.weekReportService.getLastContextById(this.weekReportId - 1)
      .subscribe(data => {
        if (data) {
          this.lastMember = data.filter((value => value.random === false))
          //增加两次，使抽中的概率更高
          this.finallyMember.push(
            ...this.lastMember.filter((context) => context.user !== undefined).map((context) => context.user)
          );
          this.finallyMember.push(
            ...this.lastMember.filter((context) => context.user !== undefined).map((context) => context.user)
          );
        }
      });
  }
  

  /**
   * 抽查人数
   */
  spotCheck() {
    this.rolesMember = this.getRandomSelection(this.formGroup.get("numbers").value, this.finallyMember);
    this.showYzModal = true;
  }

  /**
   * 获取到随机选中的人员
   * number: 选取的人数
   * members： 用户
   */
  getRandomSelection(number: number, members: User[]) {
    //过滤掉请假的
    members = members.filter(member => !this.attendMember.some(attendMember => attendMember.user.id === member.id));
    if (this.frozenMember) {
      members = members.filter(member => !this.frozenMember.some(frozenMember => frozenMember.id === member.id));

    }
    if (members.length < number) {
      this.commonService.error(() => {
      }, '超过最大人数, 请重新选择');
      throw new Error('选取的人数超过最大人数');
    }
    //最终选中的人，进行汇总的
    const selectMembers: User[] = [];
    
    for (; number > 0 ; number--) {
      //随机数
      let randomIndex = Math.floor(Math.random() * members.length);
      // 选中的人
      let selectMember = members[randomIndex];
      selectMembers.push(selectMember);
      members = members.filter(value => value.id !== selectMember.id)
    }
    
    return selectMembers;
  }

}
