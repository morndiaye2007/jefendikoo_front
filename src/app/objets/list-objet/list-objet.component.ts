import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgFor, NgIf, SlicePipe, CommonModule } from '@angular/common';
import { ObjetsService } from '../../services/objets/objets.service';
import { Objet } from '../../models/objet.model';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ErrorComponent } from '../../shared/components/error/error.component';
import { AdvancedSearchComponent } from '../../shared/components/advanced-search/advanced-search.component';

@Component({
  selector: 'app-list-objet',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, SlicePipe, LoadingComponent, ErrorComponent, AdvancedSearchComponent, CommonModule, RouterModule],
  templateUrl: './list-objet.component.html',
  styleUrls: ['./list-objet.component.css']
})
export class ListObjetComponent implements OnInit {
  searchTerm = '';
  selectedCategory = '';
  selectedDistance = '';
  selectedPrice = '';
  
  // Additional filters
  selectedRating = '';
  selectedAvailability = '';
  selectedOwner = '';
  
  // Sorting
  sortBy = 'name';
  sortDirection = 'asc';
  
  objets: Objet[] = [];
  filteredObjets: Objet[] = [];
  showNavigation = true;
  loading = true;
  error = false;
  errorMessage = '';
  
  // Advanced search filters
  advancedFilters: any = {};

  constructor(
    private router: Router,
    private objetsService: ObjetsService
  ) { }

  ngOnInit(): void {
    this.loadObjets();
    
    // Navigation toujours visible
  }

  loadObjets(): void {
    this.loading = true;
    this.error = false;
    
    this.objetsService.getObjets().subscribe({
      next: (data) => {
        this.objets = data;
        this.filteredObjets = [...this.objets];
        this.applyFilters(); // Apply initial sorting
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading objects:', error);
        this.error = true;
        this.errorMessage = 'Impossible de charger les objets. Veuillez vérifier votre connexion.';
        this.loading = false;
        // Fallback to sample data if API is not available
        this.objets = [
          {
            id: 1,
            name: 'Perceuse électrique',
            description: 'Perceuse puissante avec plusieurs accessoires. Parfaitement fonctionnelle et entretenue régulièrement.',
            price: 500,
            image: 'assets/images/perceuse.jpg',
            category: 'outils',
            location: 'Dakar Plateau',
            owner: 'Mamadou Diop',
            rating: 4.5
          },
          {
            id: 2,
            name: 'Tondeuse à gazon',
            description: 'Tondeuse électrique pour petits jardins. Lame neuve, facile à utiliser.',
            price: 1000,
            image: 'assets/images/tondeuse.jpg',
            category: 'jardin',
            location: 'Pikine',
            owner: 'Aissatou Fall',
            rating: 4.2
          },
          {
            id: 3,
            name: 'Machine à coudre',
            description: 'Machine à coudre semi-industrielle. Idéale pour les couturières professionnelles.',
            price: 2000,
            image: 'assets/images/machine-coudre.jpg',
            category: 'bricolage',
            location: 'Rufisque',
            owner: 'Fatou Ndiaye',
            rating: 4.8
          },
          {
            id: 4,
            name: 'Grille-pain',
            description: 'Grille-pain électrique avec plusieurs niveaux de cuisson. Comme neuf.',
            price: 300,
            image: 'assets/images/grille-pain.jpg',
            category: 'electromenager',
            location: 'Dakar',
            owner: 'Mamadou Diop',
            rating: 4.0
          }
        ];
        this.filteredObjets = [...this.objets];
        this.applyFilters(); // Apply initial sorting
      }
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    // Start with all objects
    let result = [...this.objets];
    
    // Apply basic filters
    result = result.filter(objet => {
      // Basic search term filter
      const matchesSearch = this.searchTerm ? 
        (objet.name.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
         objet.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
         (objet.owner && objet.owner.toLowerCase().includes(this.searchTerm.toLowerCase()))) : true;
      
      // Category filter
      const matchesCategory = this.selectedCategory ? objet.category === this.selectedCategory : true;
      
      // Distance filter (simplified for demo)
      const matchesDistance = this.selectedDistance ? true : true;
      
      // Price filter
      let matchesPrice = true;
      if (this.selectedPrice) {
        if (this.selectedPrice === '0-1000') {
          matchesPrice = objet.price <= 1000;
        } else if (this.selectedPrice === '1000-5000') {
          matchesPrice = objet.price > 1000 && objet.price <= 5000;
        } else if (this.selectedPrice === '5000+') {
          matchesPrice = objet.price > 5000;
        }
      }
      
      return matchesSearch && matchesCategory && matchesDistance && matchesPrice;
    });
    
    // Apply additional filters
    result = result.filter(objet => {
      // Rating filter
      let matchesRating = true;
      if (this.selectedRating) {
        const ratingValue = parseInt(this.selectedRating);
        matchesRating = objet.rating ? objet.rating >= ratingValue : false;
      }
      
      // Availability filter (simplified for demo)
      const matchesAvailability = this.selectedAvailability ? true : true;
      
      // Owner filter
      const matchesOwner = this.selectedOwner ? 
        (objet.owner && objet.owner.toLowerCase().includes(this.selectedOwner.toLowerCase())) : true;
      
      // Advanced filters
      let matchesAdvanced = true;
      if (this.advancedFilters.category && this.advancedFilters.category !== '') {
        matchesAdvanced = matchesAdvanced && objet.category === this.advancedFilters.category;
      }
      
      if (this.advancedFilters.maxPrice) {
        matchesAdvanced = matchesAdvanced && objet.price <= this.advancedFilters.maxPrice;
      }
      
      if (this.advancedFilters.location && this.advancedFilters.location !== '') {
        matchesAdvanced = matchesAdvanced && objet.location.toLowerCase().includes(this.advancedFilters.location.toLowerCase());
      }
      
      if (this.advancedFilters.minRating && objet.rating) {
        matchesAdvanced = matchesAdvanced && objet.rating >= this.advancedFilters.minRating;
      }
      
      return matchesRating && matchesAvailability && matchesOwner && matchesAdvanced;
    });
    
    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (this.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = (b.rating || 0) - (a.rating || 0);
          break;
        case 'date':
          // For demo, we'll use ID as a proxy for date
          comparison = a.id - b.id;
          break;
        default:
          comparison = a.name.localeCompare(b.name);
      }
      
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
    
    this.filteredObjets = result;
  }

  viewDetails(id: number): void {
    this.router.navigate(['/objets', id]);
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedDistance = '';
    this.selectedPrice = '';
    this.selectedRating = '';
    this.selectedAvailability = '';
    this.selectedOwner = '';
    this.advancedFilters = {};
    this.sortBy = 'name';
    this.sortDirection = 'asc';
    this.filteredObjets = [...this.objets];
  }

  retryLoad(): void {
    this.loadObjets();
  }
  
  // Handle advanced search
  onAdvancedSearch(event: {query: string, filters: any}): void {
    this.searchTerm = event.query;
    this.advancedFilters = event.filters;
    this.applyFilters();
  }
  
  onSuggestionSelected(suggestion: string): void {
    this.searchTerm = suggestion;
    this.applyFilters();
  }
  
  // Sorting methods
  setSortBy(field: string): void {
    if (this.sortBy === field) {
      // Toggle direction if same field
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Set new field with ascending direction
      this.sortBy = field;
      this.sortDirection = 'asc';
    }
    this.applyFilters();
  }
  
  getSortIcon(field: string): string {
    if (this.sortBy !== field) {
      return 'fa-sort';
    }
    return this.sortDirection === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }
}