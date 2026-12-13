import { Component, Input } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@Component({ selector: 'app-metric-card', standalone: true, imports: [FontAwesomeModule], templateUrl: './metric-card.component.html', styleUrl: './metric-card.component.css' })
export class MetricCardComponent { @Input() label = ''; @Input() value = ''; @Input() note = ''; @Input() icon!: IconDefinition; @Input() tone = 'green'; }
