import { Component, Input } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@Component({ selector: 'app-info-panel', standalone: true, imports: [FontAwesomeModule], templateUrl: './info-panel.component.html', styleUrl: './info-panel.component.css' })
export class InfoPanelComponent { @Input() title = ''; @Input() description = ''; @Input() icon!: IconDefinition; }
