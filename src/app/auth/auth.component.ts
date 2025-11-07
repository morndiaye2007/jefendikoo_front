import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

interface LoginRequest {
  telephone: string;
  motdepasse: string;
}

interface RegisterRequest {
  telephone: string;
  motdepasse: string;
  nomComplet: string;
  email?: string;
}

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  isLogin = true;
  email = '';
  password = '';
  fullName = '';
  loading = false;
  error = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  toggleAuthMode() {
    this.isLogin = !this.isLogin;
    this.error = '';
  }

  onSubmit() {
    this.loading = true;
    this.error = '';

    if (this.isLogin) {
      const credentials: LoginRequest = {
        telephone: this.email,
        motdepasse: this.password
      };

      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this.loading = false;
          // Navigate to home after successful authentication
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.error('Login error:', error);
          this.loading = false;
          this.error = 'Identifiants invalides. Veuillez réessayer.';
        }
      });
    } else {
      const userData: RegisterRequest = {
        telephone: this.email,
        motdepasse: this.password,
        nomComplet: this.fullName,
        email: this.email
      };

      this.authService.register(userData).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          this.loading = false;
          // Navigate to home after successful registration
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.loading = false;
          this.error = 'Erreur lors de l\'inscription. Veuillez réessayer.';
        }
      });
    }
  }

  socialLogin(provider: string): void {
    this.loading = true;
    // Simulate social login
    setTimeout(() => {
      this.loading = false;
      alert(`Connexion avec ${provider} réussie!`);
      this.router.navigate(['/home']);
    }, 1000);
  }
}