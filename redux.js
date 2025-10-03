function createStore(reducer) {
  let state;
  let listeners = [];
  function getState() { return state; }
  function dispatch(action) { state = reducer(state, action); listeners.forEach(l => l()); }
  function subscribe(listener) { listeners.push(listener); return () => { listeners = listeners.filter(l => l !== listener); }; }
  dispatch({}); return { getState, dispatch, subscribe };
}
const ADD_TO_CART = "ADD_TO_CART";
const INCREASE_ITEM = "INCREASE_ITEM";
const DECREASE_ITEM = "DECREASE_ITEM";
const DELETE_ITEM = "DELETE_ITEM";
function cartReducer(state = { items: {} }, action) {
  let items = { ...state.items };
  switch (action.type) {
    case ADD_TO_CART: items[action.payload.id] = { ...action.payload, quantity: 1 }; return { ...state, items };
    case INCREASE_ITEM: items[action.payload].quantity++; return { ...state, items };
    case DECREASE_ITEM: if (items[action.payload].quantity > 1) items[action.payload].quantity--; return { ...state, items };
    case DELETE_ITEM: delete items[action.payload]; return { ...state, items };
    default: return state;
  }
}
const store = createStore(cartReducer);