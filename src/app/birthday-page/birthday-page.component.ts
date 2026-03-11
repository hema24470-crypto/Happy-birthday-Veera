import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-birthday-page',
  templateUrl: './birthday-page.component.html',
  styleUrls: ['./birthday-page.component.scss']
})
export class BirthdayPageComponent {
  name: string = '';
  mobile: string = '';
  staticName: string = 'Veera';
  staticMobile: string = '6383221295';

  constructor(private router: Router) {}

  validate() {
    if (this.name === this.staticName && this.mobile === this.staticMobile) {
      this.router.navigate(['/greet']);
    } else {
      alert('Invalid name or mobile number!');
    }
  }
}
