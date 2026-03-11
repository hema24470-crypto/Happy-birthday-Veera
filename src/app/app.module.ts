import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { BirthdayPageComponent } from './birthday-page/birthday-page.component';
import { GreetingPageComponent } from './greeting-page/greeting-page.component';

// import { ToastClientService } from './service/toast/toast-client.service';

// import { ChartsModule, ThemeService } from 'ng2-charts';



@NgModule({
  declarations: [
    AppComponent,
    BirthdayPageComponent,
    GreetingPageComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
