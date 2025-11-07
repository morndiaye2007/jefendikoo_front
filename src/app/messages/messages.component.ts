import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MessagingService } from '../services/messaging/messaging.service';
import { MessagingComponent } from '../shared/components/messaging/messaging.component';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, RouterModule, MessagingComponent],
  template: `
    <div class="container py-4">
      <div class="row">
        <div class="col-12">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a routerLink="/home" class="text-decoration-none">Accueil</a></li>
              <li class="breadcrumb-item active" aria-current="page">Messages</li>
            </ol>
          </nav>
        </div>
      </div>
      
      <div class="row">
        <div class="col-12">
          <div class="card shadow-sm">
            <div class="card-header bg-white d-flex justify-content-between align-items-center">
              <h2 class="mb-0">Messages</h2>
              <button class="btn btn-primary" (click)="newConversation()">
                <i class="fas fa-plus me-2"></i>Nouvelle conversation
              </button>
            </div>
            <div class="card-body p-0">
              <app-messaging [currentUserId]="1"></app-messaging>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 1rem;
      border: none;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    }
    
    .card-header {
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      padding: 1.25rem 1.5rem;
    }
    
    .breadcrumb {
      background-color: transparent;
      padding: 0;
    }
  `]
})
export class MessagesComponent implements OnInit {

  constructor(private messagingService: MessagingService) { }

  ngOnInit(): void {
  }
  
  newConversation(): void {
    // In a real app, this would open a modal to select a user and object
    alert('Fonction de nouvelle conversation à implémenter');
  }
}