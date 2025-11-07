import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgFor, NgIf, CommonModule } from '@angular/common';
import { UserService } from '../services/user/user.service';

interface Objet {
  id: number;
  name: string;
  price: number;
  image: string;
  owner: string;
}

interface Reservation {
  id: number;
  objet: Objet;
  date: string;
}

interface HistoryItem {
  id: number;
  objet: Objet;
  action: string;
  date: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  rating: number;
  location: string;
}

interface UserProfile {
  user: User;
  objectsLent: Objet[];
  currentReservations: any[];
  history: any[];
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NgFor, NgIf, RouterModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userProfile: UserProfile | null = null;
  loading = true;
  error = false;

  constructor(
    private router: Router,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    // For demo purposes, we'll use a fixed user ID
    // In a real app, this would come from the authenticated user
    this.loadUserProfile(1);
  }

  loadUserProfile(userId: number): void {
    this.userService.getUserById(userId).subscribe({
      next: (data: any) => {
        // Adapter au nouveau service: construire un UserProfile minimal
        this.userProfile = {
          user: {
            id: data.id,
            name: data.nomComplet ?? data.name,
            email: data.email ?? '',
            rating: 0,
            location: ''
          },
          objectsLent: [],
          currentReservations: [],
          history: []
        };
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading user profile:', error);
        this.error = true;
        this.loading = false;
        // Fallback to sample data if API is not available
        this.userProfile = {
          user: {
            id: 1,
            name: 'Mamadou Diop',
            email: 'mamadou@example.com',
            rating: 4.5,
            location: 'Dakar, Sénégal'
          },
          objectsLent: [
            {
              id: 1,
              name: 'Perceuse électrique',
              price: 500,
              image: 'assets/images/perceuse.jpg',
              owner: 'Mamadou Diop'
            },
            {
              id: 3,
              name: 'Machine à coudre',
              price: 2000,
              image: 'assets/images/machine-coudre.jpg',
              owner: 'Fatou Ndiaye'
            }
          ],
          currentReservations: [
            {
              id: 1,
              objet: {
                id: 2,
                name: 'Tondeuse à gazon',
                price: 1000,
                image: 'assets/images/tondeuse.jpg',
                owner: 'Aissatou Fall'
              },
              date: '15-20 Octobre 2025'
            }
          ],
          history: [
            {
              id: 1,
              objet: {
                id: 4,
                name: 'Scie circulaire',
                price: 0,
                image: 'assets/images/scie.jpg',
                owner: 'Mamadou Diop'
              },
              action: 'Prêté',
              date: 'Septembre 2025'
            },
            {
              id: 2,
              objet: {
                id: 5,
                name: 'Grille-pain',
                price: 300,
                image: 'assets/images/grille-pain.jpg',
                owner: 'Aissatou Fall'
              },
              action: 'Loué',
              date: 'Août 2025'
            }
          ]
        };
      }
    });
  }

  getRecentActivities(): any[] {
    // In a real app, this would come from the API
    return [
      {
        type: 'reservation',
        title: 'Nouvelle réservation',
        description: 'Aissatou Fall a réservé votre perceuse électrique',
        date: 'Il y a 2 heures'
      },
      {
        type: 'message',
        title: 'Nouveau message',
        description: 'Mamadou Diop vous a envoyé un message concernant la tondeuse',
        date: 'Il y a 1 jour'
      },
      {
        type: 'rating',
        title: 'Nouvelle évaluation',
        description: 'Vous avez reçu 5 étoiles pour le prêt de votre machine à coudre',
        date: 'Il y a 2 jours'
      },
      {
        type: 'object',
        title: 'Objet ajouté',
        description: 'Vous avez ajouté une nouvelle scie circulaire',
        date: 'Il y a 3 jours'
      }
    ];
  }

  getActivityIcon(type: string): string {
    switch (type) {
      case 'reservation': return 'fa-calendar-check text-primary';
      case 'message': return 'fa-envelope text-success';
      case 'rating': return 'fa-star text-warning';
      case 'object': return 'fa-box-open text-info';
      default: return 'fa-bell text-secondary';
    }
  }

  logout(): void {
    // In a real app, this would call an authentication service
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      alert('Déconnexion réussie!');
      this.router.navigate(['/auth']);
    }
  }
}