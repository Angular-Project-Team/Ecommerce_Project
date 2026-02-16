import { AuthService } from './../../auth/services/authService';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import { RouterOutlet, Router } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../core/services/user-service';
import { User } from '../../core/models/user.model';

@Component({
  standalone: true,
  selector: 'app-user-profile',
  imports: [FontAwesomeModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './user-profile.html',
  styleUrls: ['./user-profile.css'],
})
export class UserProfile implements OnInit {
  faPenToSquare = faPenToSquare;

  userService: UserService = inject(UserService);
  router: Router = inject(Router);
  private readonly authService = inject(AuthService);

  userId = this.authService.getUserId();
  user = signal<User>({firstName: '', lastName: '', email: '', password: ''} as User);

  logout() {
    localStorage.removeItem('userToken');

    localStorage.clear();

    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    if (this.userId) {
      this.loadUserData(this.userId);
    } else {
      this.logout();
    }
  }

  loadUserData(id: string): void {
    this.userService.getUserById(id).subscribe({
      next: (userData) => {
        this.user.set(userData as User);
        console.log(this.userId);
      },
      error: (err) => {
        console.error('Error fetching user:', err);
      },
    });
  }

  get currentRoute() {
    return this.router.url;
  }
}
