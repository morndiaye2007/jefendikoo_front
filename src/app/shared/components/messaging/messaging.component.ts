import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessagingService } from '../../../services/messaging/messaging.service';
import { Message, Conversation } from '../../../models/message.model';

@Component({
  selector: 'app-messaging',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="messaging-container">
      <!-- Conversations List -->
      <div class="conversations-panel" [class.hidden]="selectedConversation">
        <div class="panel-header p-3 border-bottom">
          <h5 class="mb-0">Messages</h5>
        </div>
        <div class="conversations-list" style="height: calc(100% - 60px); overflow-y: auto;">
          <div 
            class="conversation-item p-3 border-bottom" 
            *ngFor="let conversation of conversations"
            [class.active]="selectedConversation?.id === conversation.id"
            (click)="selectConversation(conversation)">
            <div class="d-flex">
              <img 
                [src]="getOtherParticipant(conversation)?.avatar || 'assets/images/profile-default.jpg'" 
                [alt]="getOtherParticipant(conversation)?.name" 
                class="rounded-circle me-3" 
                style="width: 50px; height: 50px; object-fit: cover;">
              <div class="flex-grow-1">
                <div class="d-flex justify-content-between">
                  <h6 class="mb-1">{{ getOtherParticipant(conversation)?.name }}</h6>
                  <small class="text-muted">{{ conversation.lastMessageTime | date:'shortTime' }}</small>
                </div>
                <div class="d-flex justify-content-between">
                  <p class="mb-1 text-truncate" style="max-width: 70%;">{{ conversation.objectName }}</p>
                  <span class="badge bg-primary" *ngIf="conversation.unreadCount > 0">
                    {{ conversation.unreadCount }}
                  </span>
                </div>
                <p class="mb-0 text-muted text-truncate">{{ conversation.lastMessage }}</p>
              </div>
            </div>
          </div>
          
          <!-- No conversations message -->
          <div class="text-center py-5" *ngIf="conversations.length === 0">
            <i class="fas fa-comments fa-2x text-muted mb-3"></i>
            <h5>Aucune conversation</h5>
            <p class="text-muted">Vos messages avec les autres utilisateurs apparaîtront ici.</p>
          </div>
        </div>
      </div>
      
      <!-- Chat Window -->
      <div class="chat-panel" *ngIf="selectedConversation">
        <!-- Chat Header -->
        <div class="chat-header p-3 border-bottom d-flex align-items-center">
          <button class="btn btn-link d-md-none me-2" (click)="backToConversations()">
            <i class="fas fa-arrow-left"></i>
          </button>
          <img 
            [src]="getOtherParticipant(selectedConversation)?.avatar || 'assets/images/profile-default.jpg'" 
            [alt]="getOtherParticipant(selectedConversation)?.name" 
            class="rounded-circle me-3" 
            style="width: 40px; height: 40px; object-fit: cover;">
          <div class="flex-grow-1">
            <h6 class="mb-0">{{ getOtherParticipant(selectedConversation)?.name }}</h6>
            <small class="text-muted">{{ selectedConversation.objectName }}</small>
          </div>
          <button class="btn btn-link" (click)="closeChat()">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <!-- Messages List -->
        <div class="messages-list p-3" style="height: calc(100% - 120px); overflow-y: auto;">
          <div 
            class="message mb-3" 
            *ngFor="let message of messages"
            [class.sent]="message.senderId === currentUserId"
            [class.received]="message.senderId !== currentUserId">
            <div class="message-content p-3 rounded" [class.bg-primary]="message.senderId === currentUserId" [class.bg-light]="message.senderId !== currentUserId">
              <p class="mb-1">{{ message.content }}</p>
              <small class="text-muted" [class.text-white]="message.senderId === currentUserId">
                {{ message.timestamp | date:'short' }}
              </small>
            </div>
          </div>
        </div>
        
        <!-- Message Input -->
        <div class="chat-input p-3 border-top">
          <div class="input-group">
            <input 
              type="text" 
              class="form-control" 
              placeholder="Tapez votre message..." 
              [(ngModel)]="newMessage"
              (keydown.enter)="sendMessage()"
              [disabled]="!newMessage.trim()">
            <button 
              class="btn btn-primary" 
              type="button" 
              (click)="sendMessage()"
              [disabled]="!newMessage.trim()">
              <i class="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .messaging-container {
      display: flex;
      height: 500px;
      border: 1px solid #dee2e6;
      border-radius: 0.75rem;
      overflow: hidden;
    }
    
    .conversations-panel {
      width: 300px;
      border-right: 1px solid #dee2e6;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
    }
    
    .conversations-panel.hidden {
      display: none;
    }
    
    .conversation-item {
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    
    .conversation-item:hover,
    .conversation-item.active {
      background-color: #f8f9fa;
    }
    
    .chat-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    
    .message {
      display: flex;
    }
    
    .message.sent {
      justify-content: flex-end;
    }
    
    .message.received {
      justify-content: flex-start;
    }
    
    .message-content {
      max-width: 70%;
    }
    
    .message.sent .message-content {
      border-bottom-right-radius: 0;
    }
    
    .message.received .message-content {
      border-bottom-left-radius: 0;
    }
    
    .chat-input .form-control {
      border-radius: 50rem 0 0 50rem;
    }
    
    .chat-input .btn {
      border-radius: 0 50rem 50rem 0;
    }
    
    @media (max-width: 768px) {
      .conversations-panel {
        width: 100%;
      }
      
      .chat-panel {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: white;
        z-index: 1000;
      }
    }
  `]
})
export class MessagingComponent implements OnInit {
  @Input() currentUserId: number = 1;
  @Input() selectedConversationId: number | null = null;
  
  @Output() conversationSelected = new EventEmitter<Conversation>();
  @Output() chatClosed = new EventEmitter<void>();
  
  conversations: Conversation[] = [];
  selectedConversation: Conversation | null = null;
  messages: Message[] = [];
  newMessage = '';
  
  constructor(private messagingService: MessagingService) { }
  
  ngOnInit(): void {
    this.loadConversations();
    
    if (this.selectedConversationId) {
      this.messagingService.getUserConversations(this.currentUserId).subscribe(conversations => {
        const conversation = conversations.find(c => c.id === this.selectedConversationId);
        if (conversation) {
          this.selectConversation(conversation);
        }
      });
    }
  }
  
  loadConversations(): void {
    this.messagingService.getUserConversations(this.currentUserId).subscribe(conversations => {
      this.conversations = conversations;
    });
  }
  
  selectConversation(conversation: Conversation): void {
    this.selectedConversation = conversation;
    this.conversationSelected.emit(conversation);
    this.loadMessages(conversation.id);
    
    // Mark messages as read
    this.messagingService.markMessagesAsRead(conversation.id).subscribe();
  }
  
  loadMessages(conversationId: number): void {
    this.messagingService.getConversationMessages(conversationId).subscribe(messages => {
      this.messages = messages.filter(m => 
        (m.senderId === this.currentUserId && m.receiverId === this.getOtherParticipant(this.selectedConversation!)?.id) ||
        (m.senderId === this.getOtherParticipant(this.selectedConversation!)?.id && m.receiverId === this.currentUserId)
      );
    });
  }
  
  sendMessage(): void {
    if (this.newMessage.trim() && this.selectedConversation) {
      const message: Omit<Message, 'id' | 'timestamp' | 'read'> = {
        senderId: this.currentUserId,
        senderName: 'Utilisateur Actuel',
        senderAvatar: 'assets/images/profile-default.jpg',
        receiverId: this.getOtherParticipant(this.selectedConversation)?.id || 0,
        objectId: this.selectedConversation.objectId,
        objectName: this.selectedConversation.objectName,
        content: this.newMessage.trim()
      };
      
      this.messagingService.sendMessage(this.selectedConversation.id, message).subscribe(newMessage => {
        this.messages.push(newMessage);
        this.newMessage = '';
        
        // Scroll to bottom
        setTimeout(() => {
          const messagesList = document.querySelector('.messages-list');
          if (messagesList) {
            messagesList.scrollTop = messagesList.scrollHeight;
          }
        }, 100);
      });
    }
  }
  
  getOtherParticipant(conversation: Conversation): {id: number, name: string, avatar: string} | undefined {
    return conversation.participants.find(p => p.id !== this.currentUserId);
  }
  
  backToConversations(): void {
    this.selectedConversation = null;
  }
  
  closeChat(): void {
    this.selectedConversation = null;
    this.chatClosed.emit();
  }
}