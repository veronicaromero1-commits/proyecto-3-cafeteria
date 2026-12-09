import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StoreService } from '../services/store.service';
import { CafeItem } from '../store/order.store';

@Component({
  selector: 'ns-favorites',
  template: `
    <StackLayout class="p-16">
      <Label text="Favoritos" class="h3"></Label>
      <ListView [items]="favorites$ | async">
        <ng-template let-fav="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="fav.name"></Label>
            <Button col="1" text="Leer ahora" (tap)="onReadNow(fav)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class FavoritesComponent implements OnInit {
  favorites$!: Observable<CafeItem[]>;

  constructor(private storeService: StoreService) {}

  ngOnInit(): void {
    this.favorites$ = this.storeService.getFavorites();
  }

  onReadNow(item: CafeItem): void {
    this.storeService.dispatchReadNow(item);
  }
}
