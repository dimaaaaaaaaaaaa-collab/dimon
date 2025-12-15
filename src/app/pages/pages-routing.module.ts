import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageComponent } from './sections/main-page/main-page.component';
import { PagesComponent } from './pages.component';
import { YourNameComponent } from './sections/your-name/your-name.component';
import { NewsPageComponent } from '../modules/administration/pages/news-page/news-page.component';

const routes: Routes = [
    {
        path: '',
        component: PagesComponent,
        children: [
        {
            path: 'mainPage',
            component: MainPageComponent,
            
        },
        {
            path: 'mainPage/statistics/project',
            component: YourNameComponent
        },
        {
            path: 'administration',
                loadChildren: () => import('../modules/administration/administration.module').then(module => module.AdministrationModule)
        },
        {
            path: 'administration/news',
            component: NewsPageComponent
        },
        {
            path: '',
            redirectTo: 'mainPage',
            pathMatch: 'full'
        }
        ]
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
    exports: [RouterModule]
})
export class PagesRoutingModule { }