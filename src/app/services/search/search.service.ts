import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Objet } from '../../models/objet.model';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  // In a real app, this would call an API endpoint
  // For demo purposes, we'll simulate search results
  
  private mockObjects: Objet[] = [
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
    },
    {
      id: 5,
      name: 'Scie circulaire',
      description: 'Scie circulaire professionnelle avec lame diamantée. Idéale pour les travaux de menuiserie.',
      price: 1500,
      image: 'assets/images/scie.jpg',
      category: 'outils',
      location: 'Dakar Plateau',
      owner: 'Abdoulaye Diop',
      rating: 4.7
    }
  ];

  constructor() { }

  // Search objects by query
  searchObjects(query: string): Observable<Objet[]> {
    if (!query) {
      return of([]);
    }
    
    const filtered = this.mockObjects.filter(obj => 
      obj.name.toLowerCase().includes(query.toLowerCase()) ||
      obj.description.toLowerCase().includes(query.toLowerCase()) ||
      obj.category.toLowerCase().includes(query.toLowerCase())
    );
    
    return of(filtered);
  }

  // Get search suggestions
  getSearchSuggestions(query: string): Observable<string[]> {
    if (!query) {
      return of([]);
    }
    
    const suggestions = [
      'Perceuse',
      'Tondeuse',
      'Machine à coudre',
      'Grille-pain',
      'Scie',
      'Outils',
      'Jardin',
      'Électroménager'
    ].filter(suggestion => 
      suggestion.toLowerCase().includes(query.toLowerCase())
    );
    
    return of(suggestions);
  }
}