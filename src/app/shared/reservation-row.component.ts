import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarDays, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ReservationItem } from '../data/demo-data';
import { StatusBadgeComponent } from './status-badge.component';
@Component({ selector: 'app-reservation-row', standalone: true, imports: [FontAwesomeModule, StatusBadgeComponent], templateUrl: './reservation-row.component.html', styleUrl: './reservation-row.component.css' })
export class ReservationRowComponent { @Input({ required: true }) reservation!: ReservationItem; readonly calendar = faCalendarDays; readonly arrow = faArrowRight; }
