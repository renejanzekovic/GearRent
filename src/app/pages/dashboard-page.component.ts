import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faBoxOpen,
  faCalendarCheck,
  faCamera,
  faCheck,
  faDisplay,
  faLaptop,
  faMagnifyingGlass,
  faShieldHalved,
  faVolumeHigh
} from '@fortawesome/free-solid-svg-icons';
import { EquipmentCardComponent } from '../shared/equipment-card.component';
import { EQUIPMENT, EquipmentItem } from '../data/demo-data';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [FormsModule, RouterLink, FontAwesomeModule, EquipmentCardComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css'
})
export class DashboardPageComponent {
  readonly icons = {
    search: faMagnifyingGlass,
    laptop: faLaptop,
    camera: faCamera,
    audio: faVolumeHigh,
    display: faDisplay,
    box: faBoxOpen,
    calendar: faCalendarCheck,
    check: faCheck,
    shield: faShieldHalved,
    arrow: faArrowRight
  };

  readonly categories = [
    { name: 'Računalniki', description: 'Prenosniki in dodatki', icon: faLaptop },
    { name: 'Foto in video', description: 'Fotoaparati in snemanje', icon: faCamera },
    { name: 'Avdio', description: 'Mikrofoni in zvočniki', icon: faVolumeHigh },
    { name: 'Predstavitve', description: 'Projektorji in oprema', icon: faDisplay }
  ];

  readonly items: EquipmentItem[] = EQUIPMENT.filter(item => item.available).slice(0, 4);
  searchText = '';

  constructor(private readonly router: Router) {}

  get visibleItems(): EquipmentItem[] {
    const query = this.searchText.trim().toLocaleLowerCase('sl');
    if (!query) return this.items;
    return this.items.filter(item =>
      item.name.toLocaleLowerCase('sl').includes(query) ||
      item.category.toLocaleLowerCase('sl').includes(query) ||
      item.description.toLocaleLowerCase('sl').includes(query)
    );
  }

  searchEquipment(): void {
    const query = this.searchText.trim();
    this.router.navigate(['/oprema'], { queryParams: query ? { q: query } : {} });
  }
}
