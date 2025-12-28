import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RendezVous } from '../../interfaces/rendez-vous';
import { RendezVousService } from '../../services/rendez-vous/rendez-vous-service';
import { Page } from '../../interfaces/page';

@Component({
  selector: 'app-rendez-vous-liste',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rendez-vous-liste.html',
  styleUrls: ['./rendez-vous-liste.css']
})
export class RendezVousListe implements OnInit {
  // Données
  pageRdv: Page<RendezVous> | null = null;
  isLoading: boolean = false;
  currentPage: number = 0;
  pageSize: number = 10;

  constructor(private rendezVousService: RendezVousService) {}

  ngOnInit(): void {
    this.loadRendezVous();
  }

  loadRendezVous(page: number = 0): void {
    this.isLoading = true;
    this.currentPage = page;
    
    this.rendezVousService.getAll(page, this.pageSize).subscribe({
      next: (data: Page<RendezVous>) => {
        this.pageRdv = data;
        console.log("RDV chargés : ", data);
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des rendez-vous:', error);
        this.isLoading = false;
      }
    });
  }

  // Pagination
  nextPage(): void {
    console.log('nextPage appelée', {
      currentPage: this.currentPage,
      pageRdv: this.pageRdv,
      isLast: this.pageRdv?.last,
      isLoading: this.isLoading
    });
    
    if (this.pageRdv && !this.pageRdv.last && !this.isLoading) {
      this.loadRendezVous(this.currentPage + 1);
    }
  }

  prevPage(): void {
    console.log('prevPage appelée', {
      currentPage: this.currentPage,
      pageRdv: this.pageRdv,
      isFirst: this.pageRdv?.first,
      isLoading: this.isLoading
    });
    
    if (this.pageRdv && !this.pageRdv.first && !this.isLoading) {
      this.loadRendezVous(this.currentPage - 1);
    }
  }

  goToPage(page: number): void {
    console.log('goToPage appelée', {
      pageDemandée: page,
      currentPage: this.currentPage,
      totalPages: this.pageRdv?.totalPages,
      isLoading: this.isLoading
    });
    
    if (!this.isLoading && this.pageRdv && page >= 0 && page < this.pageRdv.totalPages && page !== this.currentPage) {
      this.loadRendezVous(page);
    }
  }

  // Méthodes utilitaires pour l'affichage
  formatDate(date: Date): string {
    if (!date) return 'Date non définie';
    try {
      const dateObj = new Date(date);
      if (isNaN(dateObj.getTime())) {
        return 'Date invalide';
      }
      return dateObj.toLocaleDateString('fr-FR');
    } catch (error) {
      console.error('Erreur de formatage de date:', error);
      return 'Erreur date';
    }
  }

  formatTime(date: Date): string {
    if (!date) return 'Heure non définie';
    try {
      const dateObj = new Date(date);
      if (isNaN(dateObj.getTime())) {
        return 'Heure invalide';
      }
      return dateObj.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch (error) {
      console.error('Erreur de formatage d\'heure:', error);
      return 'Erreur heure';
    }
  }

  // Getters pour l'affichage sécurisé
  get totalAppointments(): number {
    return this.pageRdv?.totalElements || 0;
  }

  get isFirstPage(): boolean {
    // Corrigé: utilisez l'opérateur de coalescence nulle
    // Si pageRdv est null/undefined ou si first est null/undefined, retourne true
    return this.pageRdv?.first ?? true;
  }

  get isLastPage(): boolean {
    // Corrigé: utilisez l'opérateur de coalescence nulle
    // Si pageRdv est null/undefined ou si last est null/undefined, retourne false
    return this.pageRdv?.last ?? false;
  }

  get pageNumbers(): number[] {
    if (!this.pageRdv || this.pageRdv.totalPages <= 1) return [];
    
    const pages: number[] = [];
    const totalPages = this.pageRdv.totalPages;
    const current = this.currentPage;
    
    // Afficher max 5 pages autour de la page courante
    let start = Math.max(0, current - 2);
    let end = Math.min(totalPages, start + 5);
    
    // Ajuster si on est près de la fin
    if (end - start < 5) {
      start = Math.max(0, end - 5);
    }
    
    for (let i = start; i < end; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  // Pour obtenir le nombre d'éléments sur la page actuelle
  get currentPageElements(): number {
    return this.pageRdv?.content?.length || 0;
  }

  // Méthodes pour les actions
  editAppointment(rdv: RendezVous): void {
    console.log('Modifier rendez-vous:', rdv.id);
    // Implémentez votre logique de modification
  }

  deleteAppointment(rdv: RendezVous): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le rendez-vous #${rdv.id} ?`)) {
      console.log('Supprimer rendez-vous:', rdv.id);
      // Implémentez votre logique de suppression
      // Après suppression, rechargez les données
      this.loadRendezVous(this.currentPage);
    }
  }

  viewDetails(rdv: RendezVous): void {
    console.log('Voir détails rendez-vous:', rdv.id);
    // Implémentez votre logique d'affichage des détails
  }

  // Méthode pour obtenir le nom du docteur
  getDoctorName(rdv: any): string {
    // Adaptez cette méthode selon la structure de vos données
    // Si votre API renvoie des informations sur le docteur
    if (rdv.docteurItemDTOS && rdv.docteurItemDTOS.length > 0) {
      const docteur = rdv.docteurItemDTOS[0];
      return `Dr. ${docteur.prenom || ''} ${docteur.nom || ''}`.trim();
    }
    return 'Non assigné';
  }

  // Méthode pour afficher les détails du docteur
  showDoctorDetails(rdv: any): void {
    console.log('Afficher docteur assigné pour le rendez-vous:', rdv);
    
    // Si votre API fournit les données du docteur
    if (rdv.docteurItemDTOS && rdv.docteurItemDTOS.length > 0) {
      const docteur = rdv.docteurItemDTOS[0];
      const nomComplet = `Dr. ${docteur.prenom || ''} ${docteur.nom || ''}`.trim();
      const specialite = docteur.specialite || 'Non spécifiée';
      const email = docteur.email || 'Non spécifié';
      const telephone = docteur.telephone || 'Non spécifié';
      
      alert(`Docteur assigné au rendez-vous #${rdv.id}:\n\n` +
            `Nom: ${nomComplet}\n` +
            `Spécialité: ${specialite}\n` +
            `Email: ${email}\n` +
            `Téléphone: ${telephone}`);
    } else {
      alert(`Aucun docteur assigné au rendez-vous #${rdv.id}`);
    }
  }

  // Méthode pour ajouter un nouveau rendez-vous
  addNewAppointment(): void {
    console.log('Ajouter un nouveau rendez-vous');
    // Implémentez votre logique d'ajout
  }
}