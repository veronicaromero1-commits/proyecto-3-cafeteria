import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StoreService } from '../services/store.service';
import { SettingsService } from '../services/settings.service';
import { CafeItem } from '../store/order.store';

@Component({
  selector: 'ns-home',
  template: `
    <ActionBar title="Cafetería - Inicio"></ActionBar>
    <StackLayout class="p-16">
      <Label [text]="'¡Hola, ' + username + '!'" class="h2"></Label>
      <Label text="Leer ahora" class="h3 mt-12"></Label>
      <ListView [items]="readNowItems$ | async">
        <ng-template let-item="item">
          <Label [text]="item.name + ' (' + item.category + ')'"></Label>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class HomeComponent implements OnInit {
  username = '';
  readNowItems$!: Observable<CafeItem[]>;

  constructor(
    private storeService: StoreService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.username = this.settingsService.getUsername();
    this.readNowItems$ = this.storeService.selectReadNow();
  }
}
