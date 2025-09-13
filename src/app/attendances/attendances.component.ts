import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Presence { [key: number]: boolean }
interface Jour { day: number; present: boolean; isSessionDay: boolean; }
interface Enfant {
  id: number;
  prenom: string;
  nom: string;
  paye: boolean;
  presence: Presence;
}

@Component({
  selector: 'app-attendances',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendances.component.html',
  styleUrls: ['./attendances.component.css']
})
export class AttendancesComponent {
  enfants: Enfant[] = [
    { id: 1, prenom: 'Marie', nom: 'Dupont', paye: true, presence: { 2: true, 9: true, 16: true, 23: true, 30: true } },
    { id: 2, prenom: 'Pierre', nom: 'Dupont', paye: false, presence: { 2: false, 9: false, 16: false, 23: false, 30: false } }
  ];

  annees: number[] = [];
  mois = [
    { name: 'Janvier', value: 0 }, { name: 'Février', value: 1 }, { name: 'Mars', value: 2 },
    { name: 'Avril', value: 3 }, { name: 'Mai', value: 4 }, { name: 'Juin', value: 5 },
    { name: 'Juillet', value: 6 }, { name: 'Août', value: 7 }, { name: 'Septembre', value: 8 },
    { name: 'Octobre', value: 9 }, { name: 'Novembre', value: 10 }, { name: 'Décembre', value: 11 }
  ];

  anneeSelectionnee = 2025;
  moisSelectionne = 1;
  calendrier: { [key: number]: Jour[][] } = {};

  constructor() {
    for (let y = 2020; y <= 2030; y++) this.annees.push(y);
    this.updateCalendars();
  }

  updateCalendars() {
    this.enfants.forEach(e => this.genererCalendrier(e.id));
  }

  genererCalendrier(enfantId: number) {
    const enfant = this.enfants.find(e => e.id === enfantId);
    if (!enfant) return;

    const y = this.anneeSelectionnee;
    const m = this.moisSelectionne;
    const nb = new Date(y, m + 1, 0).getDate();
    const fd = new Date(y, m, 1).getDay();
    const start = (fd === 0 ? 6 : fd - 1);

    let cal: Jour[][] = [];
    let semaine: Jour[] = [];

    for (let i = 0; i < start; i++) {
      semaine.push({ day: 0, present: false, isSessionDay: false });
    }

    for (let d = 1; d <= nb; d++) {
      const dayOfWeek = new Date(y, m, d).getDay();
      const isSessionDay = dayOfWeek === 0;

      let jour: Jour = {
        day: d,
        present: isSessionDay ? !!enfant.presence[d] : false,
        isSessionDay
      };

      semaine.push(jour);

      if (semaine.length === 7) {
        cal.push(semaine);
        semaine = [];
      }
    }

    if (semaine.length > 0) {
      while (semaine.length < 7) {
        semaine.push({ day: 0, present: false, isSessionDay: false });
      }
      cal.push(semaine);
    }

    this.calendrier[enfantId] = cal;
  }

  getCalendarDays(id: number) {
    return this.calendrier[id] || [];
  }
}
