import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BirthdayPageComponent } from './birthday-page/birthday-page.component';
import { GreetingPageComponent } from './greeting-page/greeting-page.component';

const routes: Routes = [
  {
    path: '',
    component: BirthdayPageComponent,
    pathMatch: 'full'
  },
  {
    path: 'greet',
    component: GreetingPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{ useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
