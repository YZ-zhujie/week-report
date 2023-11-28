import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthorityDirective } from './authority.directive';
import { HasAuthorityPipe } from './has-authority.pipe';
import {AnyAuthorityDirective} from './any-authority.directive';

/**
 * 权限模块
 */
@NgModule({
  declarations: [
    AuthorityDirective,
    HasAuthorityPipe,
    AnyAuthorityDirective
  ],
  exports: [
    AuthorityDirective,
    AnyAuthorityDirective,
    HasAuthorityPipe
  ],
  imports: [
    CommonModule
  ]
})
export class AuthorityModule { }
