const CART_KEY = "cart_v1";

export const loadCartState = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return undefined; // store default initialState use karega

    const parsed = JSON.parse(raw);

    // safety: shape ensure
    if (!parsed || typeof parsed !== "object") return undefined;
    if (!parsed.items || typeof parsed.items !== "object") return undefined;

    return { items: parsed.items };
  } catch (e) {
    return undefined;
  }
};

export const saveCartState = (cartState) => {
  try {
    // optional: empty ho to key remove
    const isEmpty = !cartState?.items || Object.keys(cartState.items).length === 0;
    if (isEmpty) {
      localStorage.removeItem(CART_KEY);
      return;
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cartState));
  } catch (e) {
    // ignore write errors
  }
};