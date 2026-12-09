import { Component } from '@angular/core';
import { MenuService, CafeItem } from '../services/menu.service';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'ns-search-catalog',
  template: `
    <StackLayout class="p-16">
      <TextField [(ngModel)]="searchQuery" hint="Buscar café o postre..."></TextField>
      <Button text="Buscar" (tap)="onSearch()"></Button>
      <ListView [items]="results" height="180">
        <ng-template let-item="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="item.name + ' - ' + item.category"></Label>
            <Button col="1" text="★" (tap)="onFavorite(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class SearchCatalogComponent {
  searchQuery = '';
  results: CafeItem[] = [];

  constructor(
    private menuService: MenuService,
    private storeService: StoreService
  ) {}

  onSearch(): void {
    this.menuService.searchMenu(this.searchQuery).subscribe((data) => {
      this.results = data;
    });
  }

  onFavorite(item: CafeItem): void {
    this.storeService.addToFavorites(item);
  }
}
