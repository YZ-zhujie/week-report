import {Component, OnInit} from '@angular/core';
import {BaseComponent} from "../../../../share/component/base-component";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, map} from "rxjs";
import {WeekReportService, WeekReportStatus} from "../../../../service/week-report.service";
import {Context} from "../../../../entity/context";
import {User} from "../../../../entity/user";
import {UserService} from "../../../../service/user.service";
import {CommonService} from "../../../../service/common-service";
import {ContextService} from "../../../../service/context-service";

/**
 * 内容index组件
 */
@Component({
    selector: 'app-index',
    templateUrl: './index.component.html',
    styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {
    currentUser: User;
    contexts: Context[];
    weekReportId: number;

    constructor(private route: ActivatedRoute,
                private router: Router,
                private weekReportService: WeekReportService,
                private userService: UserService,
                private commonService: CommonService,
                private contextService: ContextService) {
        super();
    }

    ngOnInit(): void {
        // 获取当前登录用户
        this.userService.getCurrentLoginUser$().subscribe(user => {
            if (user) {
                this.currentUser = user as User
            }
        });

        // 获取周汇报Id, 根据id获取汇报内容
        this.route.params.pipe(filter(v => !!v['id']), map(v => +v['id']))
            .subscribe(id => {
                this.weekReportId = id;
                this.weekReportService.getContextById(id)
                    .subscribe(data => {
                        this.contexts = data;
                    });
            });

        this.weekReportService.select(WeekReportService.getContextById)
            .subscribe(data => {
                this.contexts = data;
            });
    }

    /**
     * 生成周排名
     * @constructor
     */
    OgCreateRanking() {
        // 弹窗
        this.commonService.confirm(() => {
            this.weekReportService.createRankingAction(this.weekReportId).subscribe({
                    next: (data) => {
                        if (data) {
                            this.commonService.error(() => {
                            }, '在本次的汇报中，已经生成过周排名和总排名了');
                        } else {
                            this.commonService.success(() => {
                            }, '生成成功');
                        }
                    }
                }
            );
        }, '生成周排名及总排名，生成后，此操作不可逆');
    }

    /**
     * 请假开关
     *
     * @param contextId
     * @param attend true为正常考勤，false为请假状态
     */
    onChangeState(contextId: number, attend: boolean) {
        const description = attend ? '请假' : '取消请假';

        this.contextService.changeAttendState(contextId)
            .subscribe((value) => {
                this.commonService.success(() => {
                    this.weekReportService.getContextById(this.weekReportId);
                }, description + '成功');
            }, error => {
                this.commonService.error(() => {
                }, description + '失败' + error);
            });
    }

}
