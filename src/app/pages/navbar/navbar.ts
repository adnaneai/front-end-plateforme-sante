// navbar.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RendezVousService } from '../../services/rendez-vous/rendez-vous-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  searchKeyword: string = '';
  searchTimeout: any = null;
  debounceDelay: number = 800; // Augmenté pour éviter trop d'appels

  constructor(private rendezVousService: RendezVousService) {
    console.log('Navbar: Composant initialisé');
  }

  // Méthode pour gérer l'input de recherche avec debounce
  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchKeyword = input.value;
    console.log('Navbar: Input changé:', this.searchKeyword);
    
    // Annuler le timeout précédent
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    // Débounce: attendre que l'utilisateur ait fini de taper
    this.searchTimeout = setTimeout(() => {
      this.performSearch();
    }, this.debounceDelay);
  }

  // Méthode pour exécuter la recherche
  performSearch(): void {
    console.log('Navbar: Exécution de la recherche avec:', this.searchKeyword);
    
    // Émettre la recherche via le service
    this.rendezVousService.setSearchKeyword(this.searchKeyword.trim());
  }

  // Méthode pour effacer la recherche
  clearSearch(): void {
    console.log('Navbar: Effacement de la recherche');
    this.searchKeyword = '';
    // Émettre une chaîne vide pour réinitialiser
    this.rendezVousService.setSearchKeyword('');
  }

  // Méthode pour le bouton "Go"
  onSearchSubmit(event: Event): void {
    event.preventDefault(); // Empêcher le rechargement de la page
    console.log('Navbar: Soumission du formulaire');
    
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    
    this.performSearch();
  }
}