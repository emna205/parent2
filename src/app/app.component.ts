import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Location } from '@angular/common';
import { slideInAnimation } from './route-animations'; // Assurez-vous que ce fichier existe
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  animations: [slideInAnimation],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  currentRoute: string = '';
  selectedYear: number = new Date().getFullYear();
  selectedMonth: number = new Date().getMonth();
  years: number[] = [2025, 2026, 2027];
  months: string[] = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  paymentCalendar: number[][] = [];

  constructor(private location: Location, private router: Router) {
    this.updateRoute();
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
    this.updateRoute();
  }

  goBack() {
    this.location.back();
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'] || null;
  }

  updateRoute() {
    this.currentRoute = this.router.url;
  }

  updateCalendar() {
    this.paymentCalendar = this.generateCalendar(this.selectedYear, this.selectedMonth);
  }

  generateCalendar(year: number, month: number): number[][] {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayIndex = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Ajuster pour commencer à lundi
    const calendar: number[][] = [];
    let week: number[] = new Array(7).fill(0);

    let dayCount = 1;
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 7; j++) {
        if ((i === 0 && j < firstDayIndex) || dayCount > daysInMonth) {
          week[j] = 0;
        } else {
          week[j] = dayCount++;
        }
      }
      calendar.push([...week]);
      if (dayCount > daysInMonth) break;
    }
    return calendar;
  }

  getDayColor(day: number): string {
    if (!day) return 'transparent'; // Blanc pour les jours non étudiés
    const today = new Date();
    if (day === today.getDate() && this.selectedMonth === today.getMonth() && this.selectedYear === today.getFullYear()) return 'green'; // Payé aujourd'hui
    return 'red'; // Non payé par défaut
  }
}