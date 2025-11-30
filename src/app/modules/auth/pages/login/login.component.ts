import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private authService: AuthService) {}

  users: any;
  
  ngOnInit() {
    this.authService.getUsers().subscribe({
      next: (res) => {
        this.users = res;
        console.log('Users :', this.users);
      },
      error: (err) => console.error('Error fetching users:', err),
      complete: () => console.log('User fetch complete')
    });
  }
}
