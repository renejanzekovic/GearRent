import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { EquipmentItem } from '../data/demo-data';
import { StatusBadgeComponent } from './status-badge.component';
@Component({ selector: 'app-equipment-card', standalone: true, imports: [RouterLink, FontAwesomeModule, MatButtonModule, StatusBadgeComponent], templateUrl: './equipment-card.component.html', styleUrl: './equipment-card.component.css' })
export class EquipmentCardComponent { @Input({ required: true }) item!: EquipmentItem; readonly arrow = faArrowRight; }
