import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Enfant {
  id: number;
  prenom: string;
  nom: string;
  paye: boolean;
}

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css'],
})
export class AccountComponent {
  parent = {
    nom: 'Dupont',
    prenom: 'Jean',
    email: 'jean.dupont@example.com',
    telephone: '+216 22 333 444',
  };

  enfants: Enfant[] = [
    { id: 1, prenom: 'Marie', nom: 'Dupont', paye: true },
    { id: 2, prenom: 'Paul', nom: 'Dupont', paye: false },
  ];

  annees = [2024, 2025, 2026];
  mois = [
    { name: 'Janvier', value: 0 },
    { name: 'Février', value: 1 },
    { name: 'Mars', value: 2 },
    { name: 'Avril', value: 3 },
    { name: 'Mai', value: 4 },
    { name: 'Juin', value: 5 },
    { name: 'Juillet', value: 6 },
    { name: 'Août', value: 7 },
    { name: 'Septembre', value: 8 },
    { name: 'Octobre', value: 9 },
    { name: 'Novembre', value: 10 },
    { name: 'Décembre', value: 11 },
  ];
  anneeSelectionnee = 2025;
  moisSelectionne = 0;

  logout() {
    alert('Déconnexion réussie');
  }

  updateCalendars() {
    console.log('Calendrier mis à jour');
  }

  getCalendarDays(enfantId: number) {
    return [
      [
        { day: 1, present: true },
        { day: 2, present: false },
        { day: 3, present: true },
        { day: 4, present: true },
        { day: 5, present: false },
        { day: 6, present: false },
        { day: 7, present: true },
      ],
    ];
  }
}
