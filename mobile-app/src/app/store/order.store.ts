export interface CafeItem {
  id: number;
  name: string;
  category: string;
}

export interface OrderState {
  readNowItems: CafeItem[];
}

export const initialOrderState: OrderState = {
  readNowItems: []
};

// Action Type
export const READ_NOW_ACTION = '[Favorites] Read Now Cafe';

// Action Creator
export function readNowAction(item: CafeItem) {
  return {
    type: READ_NOW_ACTION,
    payload: item
  };
}

// Reducer
export function orderReducer(
  state: OrderState = initialOrderState,
  action: { type: string; payload?: CafeItem }
): OrderState {
  switch (action.type) {
    case READ_NOW_ACTION: {
      if (!action.payload) return state;
      const exists = state.readNowItems.some((i) => i.id === action.payload!.id);
      return {
        ...state,
        readNowItems: exists
          ? state.readNowItems
          : [...state.readNowItems, action.payload]
      };
    }
    default:
      return state;
  }
}

// Selector (API del Store de Redux)
export function selectReadNowItems(state: OrderState): CafeItem[] {
  return state.readNowItems;
}
