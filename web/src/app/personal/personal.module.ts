import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {IndexComponent} from './index/index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {PersonalRoutingModule} from './personal-routing.module';
import {DialogEntryModule} from "../../common/dialog-entry/dialog-entry.module";
import {PasswordChangeComponent} from "./password-change/password-change.component";
import {PipeModule} from "../../share/pipe/pipe.module";
import {UserContactPhoneComponent} from "../member/user-contact-phone/user-contact-phone.component";

/**
 * 个人中心模块
 */
@NgModule({
    declarations: [IndexComponent, PasswordChangeComponent, UserContactPhoneComponent],
    imports: [
        CommonModule,
        FormsModule,
        HttpClientModule,
        PersonalRoutingModule,
        DialogEntryModule,
        ReactiveFormsModule,
        PipeModule,
    ],
    exports: [
        UserContactPhoneComponent
    ]
})
export class PersonalModule {
}
