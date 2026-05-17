const CART_KEY = "cart_v1";

export const loadCartState = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return undefined; 

    const parsed = JSON.parse(raw);

    
    if (!parsed || typeof parsed !== "object") return undefined;
    if (!parsed.items || typeof parsed.items !== "object") return undefined;

    return { items: parsed.items };
  } catch (e) {
    return undefined;
  }
};

export const saveCartState = (cartState) => {
  try {

    const isEmpty = !cartState?.items || Object.keys(cartState.items).length === 0;
    if (isEmpty) {
      localStorage.removeItem(CART_KEY);
      return;
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cartState));
  } catch (e) {
  
  }
};