import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { LoginComponent } from './login/login.component';
import { RegisteredUserComponent } from './registered-user/registered-user.component';
import { ForgottenPasswordComponent } from './forgotten-password/forgotten-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { KoordinatorComponent } from './koordinator/koordinator.component';
import { KonferencijaDetaljiComponent } from './konferencija-detalji/konferencija-detalji.component';
import { RecenzijaFormComponent } from './recenzija-form/recenzija-form.component';
import { UnregisteredUserComponent } from './unregistered-user/unregistered-user.component';
import { RegisterKoordinatorComponent } from './register-koordinator/register-koordinator.component';

export const routes: Routes = [
    {path: "", component: UnregisteredUserComponent},
    {path: "register", component: RegisterComponent},
    {path: "register-koordinator", component: RegisterKoordinatorComponent},
    {path: "changePassword", component: ChangePasswordComponent},
    {path: "login", component: LoginComponent},
    {path: "registeredUser", component: RegisteredUserComponent},
    {path: "forgottenPassword", component: ForgottenPasswordComponent},
    {path: "resetPassword/:token", component: ResetPasswordComponent },
    {path: "koordinator", component: KoordinatorComponent},
    {path: "konferencijaDetalji", component: KonferencijaDetaljiComponent},
    {path: "recenzijaForm", component: RecenzijaFormComponent}, 
];
