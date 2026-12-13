import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlus, faBox, faCalendarCheck, faUsers, faPen, faEllipsis, faArrowRight, faCheck, faClock } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { PageTitleComponent } from '../shared/page-title.component';
import { StatusBadgeComponent } from '../shared/status-badge.component';
import { MetricCardComponent } from '../shared/metric-card.component';
import { EQUIPMENT, RESERVATIONS } from '../data/demo-data';
@Component({ selector: 'app-admin-page', standalone: true, imports: [FontAwesomeModule, MatButtonModule, MatCardModule, MatTabsModule, PageTitleComponent, StatusBadgeComponent, MetricCardComponent], templateUrl: './admin-page.component.html', styleUrl: './admin-page.component.css' })
export class AdminPageComponent { readonly icons = { plus: faPlus, box: faBox, calendar: faCalendarCheck, users: faUsers, edit: faPen, more: faEllipsis, arrow: faArrowRight, available: faCheck, pending: faClock }; readonly equipment = EQUIPMENT; readonly reservations = RESERVATIONS; readonly availableCount = EQUIPMENT.filter(item => item.available).length; readonly activeReservations = RESERVATIONS.filter(item => item.status !== 'Zaključeno').length; }
