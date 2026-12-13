import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarPlus, faClipboardCheck, faClock, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { PageTitleComponent } from '../shared/page-title.component';
import { ReservationRowComponent } from '../shared/reservation-row.component';
import { InfoPanelComponent } from '../shared/info-panel.component';
import { RESERVATIONS } from '../data/demo-data';
@Component({ selector: 'app-reservations-page', standalone: true, imports: [RouterLink, FontAwesomeModule, MatButtonModule, MatTabsModule, PageTitleComponent, ReservationRowComponent, InfoPanelComponent], templateUrl: './reservations-page.component.html', styleUrl: './reservations-page.component.css' })
export class ReservationsPageComponent { readonly icons = { add: faCalendarPlus, check: faClipboardCheck, clock: faClock, info: faCircleInfo }; readonly reservations = RESERVATIONS; }
