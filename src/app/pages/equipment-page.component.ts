import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faFilter, faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { PageTitleComponent } from '../shared/page-title.component';
import { EquipmentCardComponent } from '../shared/equipment-card.component';
import { EQUIPMENT } from '../data/demo-data';

@Component({ selector: 'app-equipment-page', standalone: true, imports: [FormsModule, FontAwesomeModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageTitleComponent, EquipmentCardComponent], templateUrl: './equipment-page.component.html', styleUrl: './equipment-page.component.css' })
export class EquipmentPageComponent {
  readonly searchIcon = faMagnifyingGlass;
  readonly filterIcon = faFilter;
  readonly emptyIcon = faBoxOpen;
  searchText = '';
  selectedCategory = 'Vse kategorije';
  readonly equipment = EQUIPMENT;
  readonly categories = ['Vse kategorije', 'Računalniki', 'Foto in video', 'Avdio', 'Predstavitve', 'Ostalo'];

  constructor(route: ActivatedRoute) {
    this.searchText = route.snapshot.queryParamMap.get('q') ?? '';
    this.selectedCategory = route.snapshot.queryParamMap.get('category') ?? 'Vse kategorije';
  }

  get filteredItems() {
    const query = this.searchText.toLocaleLowerCase('sl').trim();
    return this.equipment.filter(item =>
      (this.selectedCategory === 'Vse kategorije' || item.category === this.selectedCategory) &&
      (!query || item.name.toLocaleLowerCase('sl').includes(query) || item.inventoryCode.toLocaleLowerCase('sl').includes(query) || item.description.toLocaleLowerCase('sl').includes(query))
    );
  }
}
