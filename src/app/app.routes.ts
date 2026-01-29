import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegisterPage } from './pages/register-page/register-page';
import { Dashboard } from './pages/dashboard/dashboard';
import { Pnf } from './pages/pnf/pnf';

export const routes: Routes = [
{
path:'',component:LandingPage
},
{
path:'login',component:LoginPage
},
{
path:'register',component:RegisterPage
},
{
path:'dashboard',component:Dashboard
},
{
path:'**',component:Pnf
}

];
