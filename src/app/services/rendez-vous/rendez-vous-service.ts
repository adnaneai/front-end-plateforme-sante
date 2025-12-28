// services/rendez-vous/rendez-vous-service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { RendezVous } from '../../interfaces/rendez-vous';
import { Page } from '../../interfaces/page';

@Injectable({
  providedIn: 'root',
})
export class RendezVousService {
  
  public apiURL = 'http://localhost:8888/appointment-service';
  
  // BehaviorSubject garde la dernière valeur et l'émet aux nouveaux abonnés
  private searchKeywordSubject = new BehaviorSubject<string>('');
  
  // Observable public pour s'abonner
  public searchKeyword$ = this.searchKeywordSubject.asObservable();
    
  constructor(private httpClient: HttpClient) {}

  // Méthode pour mettre à jour le mot-clé de recherche
  setSearchKeyword(keyword: string): void {
    console.log('Service: Mise à jour du mot-clé de recherche:', keyword);
    this.searchKeywordSubject.next(keyword);
  }

  // Méthode pour obtenir le mot-clé actuel
  getCurrentSearchKeyword(): string {
    return this.searchKeywordSubject.getValue();
  }

  getAll(page: number = 0, size: number = 10): Observable<Page<RendezVous>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    console.log('Service: Chargement des rendez-vous, page:', page);
    return this.httpClient.get<Page<RendezVous>>(`${this.apiURL}/rendezvouss`, { params });
  }

  searchByKeyword(keyword: string, page: number = 0, size: number = 10): Observable<Page<RendezVous>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page.toString())
      .set('size', size.toString());

    console.log('Service: Recherche par mot-clé:', { keyword, page, size });
    return this.httpClient.get<Page<RendezVous>>(`${this.apiURL}/search`, { params });
  }
}