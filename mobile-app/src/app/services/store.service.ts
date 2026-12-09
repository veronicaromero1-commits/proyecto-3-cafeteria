import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  initialOrderState,
  orderReducer,
  readNowAction,
  selectReadNowItems,
  CafeItem,
  OrderState
} from '../store/order.store';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private state$ = new BehaviorSubject<OrderState>(initialOrderState);
  private favorites$ = new BehaviorSubject<CafeItem[]>([]);

  getFavorites(): Observable<CafeItem[]> {
    return this.favorites$.asObservable();
  }

  addToFavorites(item: CafeItem): void {
    const current = this.favorites$.getValue();
    if (!current.some((f) => f.id === item.id)) {
      this.favorites$.next([...current, item]);
    }
  }

  dispatchReadNow(item: CafeItem): void {
    const nextState = orderReducer(this.state$.getValue(), readNowAction(item));
    this.state$.next(nextState);
  }

  selectReadNow(): Observable<CafeItem[]> {
    return this.state$.pipe(map((s) => selectReadNowItems(s)));
  }
}
