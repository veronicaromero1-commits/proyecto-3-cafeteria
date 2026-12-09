import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
  NativeScriptHttpClientModule
} from '@nativescript/angular';

import { HomeComponent } from './pages/home.component';
import { SearchCatalogComponent } from './pages/search-catalog.component';
import { FavoritesComponent } from './pages/favorites.component';
import { SettingsComponent } from './pages/settings.component';
import { MenuService } from './services/menu.service';
import { SettingsService } from './services/settings.service';
import { StoreService } from './services/store.service';

@NgModule({
  declarations: [
    HomeComponent,
    SearchCatalogComponent,
    FavoritesComponent,
    SettingsComponent
  ],
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    NativeScriptHttpClientModule
  ],
  providers: [
    MenuService,
    SettingsService,
    StoreService
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
