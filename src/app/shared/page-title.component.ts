import { Component, Input } from '@angular/core';
@Component({ selector: 'app-page-title', standalone: true, templateUrl: './page-title.component.html', styleUrl: './page-title.component.css' })
export class PageTitleComponent { @Input() eyebrow = 'GEARRENT'; @Input({ required: true }) title = ''; @Input() subtitle = ''; }
