import { Component, Input } from '@angular/core';
@Component({ selector: 'app-status-badge', standalone: true, templateUrl: './status-badge.component.html', styleUrl: './status-badge.component.css' })
export class StatusBadgeComponent { @Input() status = 'V obdelavi'; get tone(): string { if (this.status === 'Potrjeno' || this.status === 'Na voljo' || this.status === 'Zaključeno') return 'success'; if (this.status === 'Zavrnjeno' || this.status === 'V vzdrževanju') return 'danger'; if (this.status === 'Izposojeno') return 'info'; return 'warning'; } }
