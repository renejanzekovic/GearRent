import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faCheck, faLocationDot, faCalendarCheck, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PageTitleComponent } from '../shared/page-title.component';
import { StatusBadgeComponent } from '../shared/status-badge.component';
import { InfoPanelComponent } from '../shared/info-panel.component';
import { EQUIPMENT } from '../data/demo-data';
@Component({ selector: 'app-equipment-detail-page', standalone: true, imports: [FormsModule, RouterLink, FontAwesomeModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, PageTitleComponent, StatusBadgeComponent, InfoPanelComponent], templateUrl: './equipment-detail-page.component.html', styleUrl: './equipment-detail-page.component.css' })
export class EquipmentDetailPageComponent {
  readonly icons = { back: faArrowLeft, check: faCheck, location: faLocationDot, calendar: faCalendarCheck, shield: faShieldHalved };
  dateFrom = '';
  dateTo = '';
  purpose = '';
  reservationMessage = '';
  constructor(private readonly route: ActivatedRoute) {}
  submitReservation(): void {
    this.reservationMessage = 'Zahtevek je prikazan samo kot predstavitev. V tej različici se rezervacija ne shrani.';
  }
  get item() { const id = Number(this.route.snapshot.paramMap.get('id')); return EQUIPMENT.find(entry => entry.id === id) ?? EQUIPMENT[0]; }
}
