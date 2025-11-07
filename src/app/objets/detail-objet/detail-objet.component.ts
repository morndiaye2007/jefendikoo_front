import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { ObjetsService } from '../../services/objets/objets.service';
import { CommentsService } from '../../services/comments/comments.service';
import { Objet } from '../../models/objet.model';
import { Comment } from '../../models/comment.model';
import { RatingComponent } from '../../shared/components/rating/rating.component';
import { CommentListComponent } from '../../shared/components/comment-list/comment-list.component';
import { MessagingComponent } from '../../shared/components/messaging/messaging.component';

@Component({
  selector: 'app-detail-objet',
  standalone: true,
  imports: [NgIf, NgFor, RouterModule, DatePipe, RatingComponent, CommentListComponent, MessagingComponent],
  templateUrl: './detail-objet.component.html',
  styleUrls: ['./detail-objet.component.css']
})
export class DetailObjetComponent implements OnInit {
  objet: Objet | null = null;
  loading = true;
  error = false;
  showNavigation = false;
  selectedImageIndex = 0;
  images: string[] = [];
  
  // Comments and ratings
  comments: Comment[] = [];
  averageRating = 0;
  
  // Messaging
  showMessaging = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private objetsService: ObjetsService,
    private commentsService: CommentsService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadObjet(id);
      this.loadComments(id);
    }
    
    // Check if user is authenticated (simplified check)
    this.showNavigation = !!localStorage.getItem('jefandikoo_token');
  }

  loadObjet(id: number): void {
    this.objetsService.getObjetById(id).subscribe({
      next: (data) => {
        this.objet = {
          id: data.id,
          name: data.name,
          description: data.description,
          price: data.price,
          image: data.image,
          category: data.category,
          location: data.location,
          owner: data.owner || 'Propriétaire inconnu',
          rating: data.rating || 0
        };
        this.loading = false;
        // For demo, we'll create an array of images
        this.images = [
          this.objet.image,
          'assets/images/default-object.jpg',
          'assets/images/perceuse.jpg'
        ];
      },
      error: (error) => {
        console.error('Error loading object:', error);
        this.error = true;
        this.loading = false;
        // Fallback to sample data if API is not available
        this.objet = {
          id: 1,
          name: 'Perceuse électrique',
          description: 'Perceuse puissante avec plusieurs accessoires. Parfaitement fonctionnelle et entretenue régulièrement. Idéale pour vos projets de bricolage. Marque professionnelle avec garantie d\'un an.',
          price: 500,
          image: 'assets/images/perceuse.jpg',
          category: 'outils',
          location: 'Dakar Plateau',
          owner: 'Mamadou Diop',
          rating: 4.5
        };
        // For demo, we'll create an array of images
        this.images = [
          this.objet.image,
          'assets/images/default-object.jpg',
          'assets/images/tondeuse.jpg'
        ];
      }
    });
  }
  
  loadComments(objectId: number): void {
    // Load comments
    this.commentsService.getObjectComments(objectId).subscribe({
      next: (comments) => {
        this.comments = comments;
      },
      error: (error) => {
        console.error('Error loading comments:', error);
        // Fallback to sample comments
        this.comments = [
          {
            id: 1,
            userId: 1,
            userName: 'Mamadou Diop',
            userAvatar: 'assets/images/profile-default.jpg',
            rating: 5,
            comment: 'Objet en excellent état, propriétaire très sympathique. Location parfaite!',
            date: '2023-10-15'
          },
          {
            id: 2,
            userId: 2,
            userName: 'Aissatou Fall',
            userAvatar: 'assets/images/profile-default.jpg',
            rating: 4,
            comment: 'Très bon outil, bien entretenu. Livraison rapide et propriétaire disponible.',
            date: '2023-09-22'
          }
        ];
      }
    });
    
    // Load average rating
    this.commentsService.getObjectAverageRating(objectId).subscribe({
      next: (rating) => {
        this.averageRating = rating;
      },
      error: (error) => {
        console.error('Error loading average rating:', error);
        // Fallback to sample rating
        this.averageRating = 4.5;
      }
    });
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  reserveObjet(): void {
    if (this.objet) {
      alert(`Objet "${this.objet.name}" réservé avec succès!`);
      // In a real app, this would call a service to handle the reservation
    }
  }

  sendMessage(): void {
    // Instead of just showing an alert, we'll show the messaging interface
    this.showMessaging = true;
  }

  goBack(): void {
    this.router.navigate(['/objets']);
  }
  
  // Handle adding a new comment
  onCommentAdded(commentData: {rating: number, comment: string}): void {
    if (this.objet) {
      // In a real app, this would call the API to save the comment
      const newComment: Comment = {
        id: this.comments.length + 1,
        userId: 1, // Current user ID
        userName: 'Utilisateur Actuel',
        userAvatar: 'assets/images/profile-default.jpg',
        rating: commentData.rating,
        comment: commentData.comment,
        date: new Date().toISOString().split('T')[0]
      };
      
      this.comments.unshift(newComment);
      
      // Recalculate average rating
      const sum = this.comments.reduce((acc, comment) => acc + comment.rating, 0);
      this.averageRating = parseFloat((sum / this.comments.length).toFixed(1));
      
      alert('Commentaire ajouté avec succès!');
    }
  }
  
  onChatClosed(): void {
    this.showMessaging = false;
  }
}