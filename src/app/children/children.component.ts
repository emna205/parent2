import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-children',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './children.component.html',
  styleUrls: ['./children.component.css'],
})
export class ChildrenComponent {
  children = [
    {
      nom: 'Marie',
      prenom: 'Dupont',
      age: 10,
      niveau: 'CM2',
      certificats: ['Natation', 'Maths'],
      photo: 'assets/marie.jpg',
    },
    {
      nom: 'Paul',
      prenom: 'Dupont',
      age: 8,
      niveau: 'CE2',
      certificats: ['Lecture'],
      photo: 'assets/paul.jpg',
    },
  ];

  selectedChild: any = null;

  selectChild(child: any) {
    this.selectedChild = child;
  }
}
