import { Component, OnInit, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../../services/search/search.service';
import { Objet } from '../../../models/objet.model';

@Component({
  selector: 'app-advanced-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="advanced-search-container">
      <!-- Search Input -->
      <div class="search-input-container position-relative">
        <div class="input-group">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-search text-muted"></i>
          </span>
          <input 
            #searchInput
            type="text" 
            class="form-control border-start-0" 
            placeholder="Rechercher des objets, catégories, mots-clés..." 
            [(ngModel)]="searchQuery"
            (input)="onSearchInput()"
            (focus)="onSearchFocus()"
            (blur)="onSearchBlur()"
            (keydown)="onKeyDown($event)">
          <button 
            class="btn btn-outline-secondary" 
            type="button"
            (click)="clearSearch()"
            *ngIf="searchQuery">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <!-- Search Suggestions -->
        <div 
          class="search-suggestions-dropdown shadow" 
          *ngIf="showSuggestions && suggestions.length > 0">
          <div 
            class="suggestion-item p-3 border-bottom" 
            *ngFor="let suggestion of suggestions; let i = index"
            (mousedown)="selectSuggestion(suggestion)"
            [class.active]="i === activeSuggestionIndex">
            <i class="fas fa-search me-2 text-muted"></i>
            {{ suggestion }}
          </div>
        </div>
      </div>
      
      <!-- Advanced Filters (Collapsible) -->
      <div class="advanced-filters mt-3" *ngIf="showAdvancedFilters">
        <div class="card">
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Catégorie</label>
                <select class="form-select" [(ngModel)]="selectedCategory">
                  <option value="">Toutes les catégories</option>
                  <option value="outils">Outils</option>
                  <option value="electromenager">Électroménager</option>
                  <option value="jardin">Jardin</option>
                  <option value="bricolage">Bricolage</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">Prix maximum (FCFA)</label>
                <input 
                  type="number" 
                  class="form-control" 
                  placeholder="Ex: 5000"
                  [(ngModel)]="maxPrice">
              </div>
              <div class="col-md-6">
                <label class="form-label">Localisation</label>
                <input 
                  type="text" 
                  class="form-control" 
                  placeholder="Ex: Dakar, Pikine..."
                  [(ngModel)]="location">
              </div>
              <div class="col-md-6">
                <label class="form-label">Note minimale</label>
                <select class="form-select" [(ngModel)]="minRating">
                  <option value="">Toute note</option>
                  <option value="5">5 étoiles</option>
                  <option value="4">4 étoiles et plus</option>
                  <option value="3">3 étoiles et plus</option>
                </select>
              </div>
            </div>
            <div class="d-flex justify-content-end mt-3">
              <button class="btn btn-primary" (click)="applyAdvancedFilters()">
                <i class="fas fa-filter me-2"></i>Appliquer les filtres
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Toggle Advanced Filters -->
      <div class="text-center mt-2">
        <button 
          class="btn btn-sm btn-outline-primary" 
          (click)="toggleAdvancedFilters()">
          <i class="fas" [ngClass]="showAdvancedFilters ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
          {{ showAdvancedFilters ? 'Masquer les filtres avancés' : 'Afficher les filtres avancés' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .advanced-search-container {
      position: relative;
    }
    
    .search-input-container {
      position: relative;
    }
    
    .search-suggestions-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border-radius: 0.75rem;
      z-index: 1000;
      max-height: 300px;
      overflow-y: auto;
      border: 1px solid #dee2e6;
    }
    
    .suggestion-item {
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    
    .suggestion-item:hover,
    .suggestion-item.active {
      background-color: #f8f9fa;
    }
    
    .advanced-filters .card {
      border-radius: 0.75rem;
      border: 1px solid #dee2e6;
    }
    
    .form-control, .form-select {
      border-radius: 0.75rem;
    }
  `]
})
export class AdvancedSearchComponent implements OnInit {
  @Output() search = new EventEmitter<{query: string, filters: any}>();
  @Output() suggestionSelected = new EventEmitter<string>();
  
  @ViewChild('searchInput') searchInput!: ElementRef;
  
  searchQuery = '';
  suggestions: string[] = [];
  showSuggestions = false;
  activeSuggestionIndex = -1;
  showAdvancedFilters = false;
  
  // Advanced filters
  selectedCategory = '';
  maxPrice: number | null = null;
  location = '';
  minRating: string = '';
  
  private debounceTimer: any;

  constructor(private searchService: SearchService) { }

  ngOnInit(): void {
  }
  
  onSearchInput(): void {
    // Clear previous timer
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    
    // Set new timer
    this.debounceTimer = setTimeout(() => {
      this.fetchSuggestions();
    }, 300);
  }
  
  onSearchFocus(): void {
    if (this.searchQuery) {
      this.fetchSuggestions();
    }
  }
  
  onSearchBlur(): void {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      this.showSuggestions = false;
      this.activeSuggestionIndex = -1;
    }, 200);
  }
  
  onKeyDown(event: KeyboardEvent): void {
    if (!this.showSuggestions) return;
    
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.activeSuggestionIndex = Math.min(this.activeSuggestionIndex + 1, this.suggestions.length - 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeSuggestionIndex = Math.max(this.activeSuggestionIndex - 1, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (this.activeSuggestionIndex >= 0 && this.suggestions[this.activeSuggestionIndex]) {
          this.selectSuggestion(this.suggestions[this.activeSuggestionIndex]);
        } else {
          this.performSearch();
        }
        break;
      case 'Escape':
        this.showSuggestions = false;
        this.activeSuggestionIndex = -1;
        break;
    }
  }
  
  fetchSuggestions(): void {
    if (this.searchQuery.length > 1) {
      this.searchService.getSearchSuggestions(this.searchQuery).subscribe({
        next: (suggestions) => {
          this.suggestions = suggestions;
          this.showSuggestions = suggestions.length > 0;
          this.activeSuggestionIndex = -1;
        },
        error: (error) => {
          console.error('Error fetching suggestions:', error);
          this.suggestions = [];
          this.showSuggestions = false;
        }
      });
    } else {
      this.suggestions = [];
      this.showSuggestions = false;
    }
  }
  
  selectSuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.showSuggestions = false;
    this.activeSuggestionIndex = -1;
    this.suggestionSelected.emit(suggestion);
    this.performSearch();
  }
  
  clearSearch(): void {
    this.searchQuery = '';
    this.suggestions = [];
    this.showSuggestions = false;
    this.activeSuggestionIndex = -1;
  }
  
  toggleAdvancedFilters(): void {
    this.showAdvancedFilters = !this.showAdvancedFilters;
  }
  
  applyAdvancedFilters(): void {
    this.performSearch();
  }
  
  performSearch(): void {
    const filters = {
      category: this.selectedCategory,
      maxPrice: this.maxPrice,
      location: this.location,
      minRating: this.minRating ? parseInt(this.minRating) : null
    };
    
    this.search.emit({
      query: this.searchQuery,
      filters: filters
    });
  }
}