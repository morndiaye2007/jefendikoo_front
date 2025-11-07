import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { NgIf } from '@angular/common';
import { ObjetsService } from '../../services/objets/objets.service';
import { Objet } from '../../models/objet.model';

interface ObjetForm {
  name: string;
  description: string;
  price: number;
  category: string;
  availability: string;
}

@Component({
  selector: 'app-add-objet',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './add-objet.component.html',
  styleUrls: ['./add-objet.component.css']
})
export class AddObjetComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  
  objetForm!: FormGroup;
  selectedImage: string | ArrayBuffer | null = null;
  submitting = false;
  imageFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private objetsService: ObjetsService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.objetForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      availability: ['', Validators.required]
    });
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      if (file.type.match('image.*')) {
        this.processFile(file);
      }
    }
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.processFile(file);
    }
  }

  processFile(file: File): void {
    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.selectedImage = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  getFormProgress(): number {
    if (!this.objetForm) return 0;
    
    const totalControls = Object.keys(this.objetForm.controls).length;
    let filledControls = 0;
    
    Object.keys(this.objetForm.controls).forEach(key => {
      const control = this.objetForm.get(key);
      if (control && control.value && control.value !== '') {
        filledControls++;
      }
    });
    
    // Add image progress if selected
    if (this.selectedImage) {
      filledControls++;
    }
    
    return Math.min(100, (filledControls / (totalControls + 1)) * 100);
  }

  async onSubmit(): Promise<void> {
    if (this.objetForm.valid && this.imageFile) {
      this.submitting = true;
      try {
        // 1) Upload image
        const formData = new FormData();
        formData.append('file', this.imageFile);
        const uploadRes: any = await this.http.post(`${environment.apiBase}/images/upload`, formData).toPromise();
        const imageUrl = uploadRes?.payload ?? '';

        // 2) Map front -> back DTO
        const formValue: ObjetForm = this.objetForm.value;
        const body = {
          nom: formValue.name,
          description: formValue.description,
          prixUnitaire: formValue.price,
          image: imageUrl,
          categorie: formValue.category,
          statutLocation: 'LIBRE',
          proprietaireId: 1
        };

        // 3) Create object
        await this.http.post(`${environment.apiBase}/objets`, body).toPromise();

        this.submitting = false;
        alert('Objet publié avec succès!');
        this.router.navigate(['/objets']);
      } catch (error) {
        console.error('Erreur lors de la création de l\'objet:', error);
        this.submitting = false;
        alert('Erreur lors de la publication. Veuillez réessayer.');
      }
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.objetForm.controls).forEach(key => {
        const control = this.objetForm.get(key);
        control?.markAsTouched();
      });
      
      // Show error if no image selected
      if (!this.imageFile) {
        alert('Veuillez sélectionner une image pour l\'objet.');
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/objets']);
  }
}