import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBoxOpen, faCalendarCheck, faShieldHalved, faEnvelope, faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { MatCardModule } from '@angular/material/card';
import { PageTitleComponent } from '../shared/page-title.component';
import { InfoPanelComponent } from '../shared/info-panel.component';
@Component({ selector: 'app-about-page', standalone: true, imports: [FontAwesomeModule, MatCardModule, PageTitleComponent, InfoPanelComponent], templateUrl: './about-page.component.html', styleUrl: './about-page.component.css' })
export class AboutPageComponent { readonly icons = { equipment: faBoxOpen, booking: faCalendarCheck, safety: faShieldHalved, email: faEnvelope, phone: faPhone, location: faLocationDot }; }
