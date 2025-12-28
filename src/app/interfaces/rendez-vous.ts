// interfaces/rendez-vous.ts
export interface RendezVous {
    id: number;
    dateRendezVous: Date;  // Changez de 'date' à 'dateRendezVous'
    patientId: number;
    nom: string;
    prenom: string;
}