import { Routes } from '@angular/router';
import { Page1 } from './page1/page1';
import { Page2 } from './page2/page2';
import { Page11 } from './page11/page11';
import { Page22 } from './page22/page22';

export const routes: Routes = [
    { path : 'page1', component : Page1},
    { path : 'page2', component : Page2},
    { path : 'page11', component : Page11},
    { path : 'page22', component : Page22}
];
