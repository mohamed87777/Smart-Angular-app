import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { PortfolioComponent} from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
{
    path:"",redirectTo:'home',pathMatch:"full",title:'home'
},
{path:'home' ,component:Home,title:'home'},
{path:'about' ,component:About,title:'about'},
{path:'portfolio' ,component:PortfolioComponent ,title:'portfolio'},
{path:'contact' ,component:Contact,title:'contact'},
{path:'**' ,component:Home ,title:'home'}








];
