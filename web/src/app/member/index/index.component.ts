import {Component, OnInit} from '@angular/core';
import {Page} from "@yunzhi/ng-common";
import {User} from "../../../entity/user";
import {environment} from "../../../environments/environment";
import {FormControl, FormGroup} from "@angular/forms";
import {UserService} from "../../../service/user.service";
import {Observable, takeUntil} from "rxjs";
import {BaseComponent} from "../../../share/component/base-component";
import {CommonService} from "../../../service/common-service";
import {HttpEvent} from "@angular/common/http";


const IMMETypes = {
  xlsx: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/wps-office.xlsx'
  ]
};

/**
 * 用户（成员）index组件
 */
@Component({
  selector: 'app-index', templateUrl: './index.component.html', styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponent implements OnInit {
  pageData: Page<User> = new Page<User>();
  showImportComponent = false;

  excelIMME = IMMETypes.xlsx;
  
  /**
   * 导入函数.
   */
  importFun: (file: File) => Observable<HttpEvent<object>>;

  param = {
    page: 0, size: environment.size, name: ''
  };

  formGroup = new FormGroup({
    name: new FormControl<string>('')
  });

  constructor(private userService: UserService, private commonService: CommonService) {
    super();
  }

  ngOnInit() {
    this.importFun = (file: File) => {
      return this.userService.import(file);
    }

    this.reload();
    // select ProjectService.pageData值发生变化会重新订阅
    this.userService.select(UserService.pageData).pipe(takeUntil(this.ngOnDestroy$))
      .subscribe(data => {
        this.pageData = data;
      });
  }

  delete(name: string, id: number): void {
    this.commonService.confirm(() => {
      this.userService.deleteAction(id).subscribe(() => {
        this.commonService.success(() => {
        }, '删除成功');
      }, error => {
        this.commonService.error(() => {
        }, '删除失败' + error)
      });
    }, '是否删除' + name);
  }

  /**
   * 请求Page<Project>数据
   */
  reload(): void {
    this.userService.pageDataAction(this.param);
  }

  /**
   * 根据页数进行查询
   */
  onChangePage(page: number): void {
    this.param.page = page;
    this.reload();
  }

  /**
   * 根据大小进行查询
   */
  onChangeSize(size: number): void {
    this.param.size = size;
    this.reload();
  }

  /**
   * 根据名字进行查询
   */
  onQuery(): void {
    this.param.name = this.formGroup.get('name').value;
    this.reload();
  }

  resetPassword(id: number) {
    this.commonService.confirm(() => {
      this.userService.resetPassword(id).subscribe((data) => {
        this.commonService.success(() => {
        }, '新密码:' + data);
      }, error => {
        this.commonService.error(() => {
        }, '重置密码失败' + error)
      });
    }, '是否重置密码');
  }

  onChangeState(id: number, status: boolean) {
    const description =  status ? '冻结' : '解冻';

    this.userService.changeState(id).subscribe((value) => {
      this.commonService.success(() => {
      }, description + '成功');
    }, error => {
      this.commonService.error(() => {
      }, description + '失败' + error);
    });
  }

  onImportButtonClick() {
    this.showImportComponent = true;
  }

  /**
   * 导入完成
   */
  onImported(): void {
    this.showImportComponent = false;
    this.commonService.success(() => {
      this.userService.pageDataAction(this.param);
    }, '', '上传成功');
  }

  /**
   * 取消导入
   */
  onImportCancel(): void {
    this.showImportComponent = false;
  }
}
