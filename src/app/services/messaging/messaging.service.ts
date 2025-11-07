import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Message, Conversation } from '../../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class MessagingService {
  // In a real app, this would call an API endpoint
  // For demo purposes, we'll simulate messaging data
  
  private mockConversations: Conversation[] = [
    {
      id: 1,
      participants: [
        { id: 1, name: 'Mamadou Diop', avatar: 'assets/images/profile-default.jpg' },
        { id: 2, name: 'Aissatou Fall', avatar: 'assets/images/profile-default.jpg' }
      ],
      objectId: 1,
      objectName: 'Perceuse électrique',
      objectImage: 'assets/images/perceuse.jpg',
      lastMessage: 'Bonjour, je suis intéressé par votre perceuse. Est-elle toujours disponible ?',
      lastMessageTime: '2023-10-15T14:30:00',
      unreadCount: 1
    },
    {
      id: 2,
      participants: [
        { id: 1, name: 'Mamadou Diop', avatar: 'assets/images/profile-default.jpg' },
        { id: 3, name: 'Fatou Ndiaye', avatar: 'assets/images/profile-default.jpg' }
      ],
      objectId: 3,
      objectName: 'Machine à coudre',
      objectImage: 'assets/images/machine-coudre.jpg',
      lastMessage: 'Je peux venir la récupérer demain après-midi si cela vous convient.',
      lastMessageTime: '2023-10-14T10:15:00',
      unreadCount: 0
    }
  ];
  
  private mockMessages: Message[] = [
    {
      id: 1,
      senderId: 2,
      senderName: 'Aissatou Fall',
      senderAvatar: 'assets/images/profile-default.jpg',
      receiverId: 1,
      objectId: 1,
      objectName: 'Perceuse électrique',
      content: 'Bonjour, je suis intéressé par votre perceuse. Est-elle toujours disponible ?',
      timestamp: '2023-10-15T14:30:00',
      read: false
    },
    {
      id: 2,
      senderId: 1,
      senderName: 'Mamadou Diop',
      senderAvatar: 'assets/images/profile-default.jpg',
      receiverId: 2,
      objectId: 1,
      objectName: 'Perceuse électrique',
      content: 'Bonjour Aissatou, oui elle est toujours disponible. Vous pouvez venir la récupérer quand vous voulez.',
      timestamp: '2023-10-15T15:45:00',
      read: true
    },
    {
      id: 3,
      senderId: 2,
      senderName: 'Aissatou Fall',
      senderAvatar: 'assets/images/profile-default.jpg',
      receiverId: 1,
      objectId: 1,
      objectName: 'Perceuse électrique',
      content: 'Parfait ! Je peux venir demain matin vers 10h si cela vous convient.',
      timestamp: '2023-10-15T16:20:00',
      read: false
    }
  ];
  
  private conversationsSubject = new BehaviorSubject<Conversation[]>(this.mockConversations);
  public conversations$ = this.conversationsSubject.asObservable();
  
  private messagesSubject = new BehaviorSubject<Message[]>(this.mockMessages);
  public messages$ = this.messagesSubject.asObservable();

  constructor() { }

  // Get user conversations
  getUserConversations(userId: number): Observable<Conversation[]> {
    const userConversations = this.mockConversations.filter(conv => 
      conv.participants.some(p => p.id === userId)
    );
    return of(userConversations);
  }

  // Get messages for a conversation
  getConversationMessages(conversationId: number): Observable<Message[]> {
    // In a real app, we would filter by conversationId
    // For demo, we return all messages
    return of(this.mockMessages);
  }

  // Send a new message
  sendMessage(conversationId: number, message: Omit<Message, 'id' | 'timestamp' | 'read'>): Observable<Message> {
    const newMessage: Message = {
      id: this.mockMessages.length + 1,
      ...message,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    this.mockMessages.push(newMessage);
    this.messagesSubject.next(this.mockMessages);
    
    // Update conversation last message
    const conversation = this.mockConversations.find(c => c.id === conversationId);
    if (conversation) {
      conversation.lastMessage = message.content;
      conversation.lastMessageTime = newMessage.timestamp;
      if (message.senderId !== 1) { // If not sent by current user
        conversation.unreadCount++;
      }
      this.conversationsSubject.next(this.mockConversations);
    }
    
    return of(newMessage);
  }

  // Mark messages as read
  markMessagesAsRead(conversationId: number): Observable<boolean> {
    const conversation = this.mockConversations.find(c => c.id === conversationId);
    if (conversation) {
      conversation.unreadCount = 0;
      this.conversationsSubject.next(this.mockConversations);
      return of(true);
    }
    return of(false);
  }
  
  // Create a new conversation
  createConversation(participants: number[], objectId: number): Observable<Conversation> {
    const newConversation: Conversation = {
      id: this.mockConversations.length + 1,
      participants: participants.map(id => ({
        id,
        name: `User ${id}`,
        avatar: 'assets/images/profile-default.jpg'
      })),
      objectId: objectId,
      objectName: 'Nouvel objet',
      objectImage: 'assets/images/default-object.jpg',
      lastMessage: '',
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0
    };
    
    this.mockConversations.push(newConversation);
    this.conversationsSubject.next(this.mockConversations);
    return of(newConversation);
  }
}