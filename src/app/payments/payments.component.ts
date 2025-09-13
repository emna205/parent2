import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.css'],
})
export class PaymentsComponent {
  children = [
    {
      prenom: 'Marie',
      paidMonths: ['Janvier', 'Février'],
      unpaidMonths: ['Mars', 'Avril'],
    },
    {
      prenom: 'Paul',
      paidMonths: ['Janvier'],
      unpaidMonths: ['Février', 'Mars', 'Avril'],
    },
  ];
}
