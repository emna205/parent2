import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activities.component.html',
  styleUrls: ['./activities.component.css'],
})
export class ActivitiesComponent {
  activities = [
    { titre: 'Tournoi de foot', date: '2025-09-15' },
    { titre: 'Sortie musée', date: '2025-09-20' },
  ];

  reserve(activity: any) {
    alert('Réservé pour : ' + activity.titre);
  }
}
