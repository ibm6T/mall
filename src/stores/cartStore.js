import { create } from "zustand";

// Recoil: atoms/cartState.js (atom + cartTotalState selector)  →  Zustand: stores/cartStore.js

const useCartStore = create((set) => ({
  cartItems: [],

  setCartItems: (items) => set({ cartItems: items }),

  // useResetRecoilState(cartState) 에 해당
  resetCart: () => set({ cartItems: [] }),
}));

// Recoil selector(cartTotalState) 대신 사용하는 '선택자 함수'
// 숫자(원시값)를 반환하므로 v5 에서도 무한 루프 걱정이 없다.
export const selectCartTotal = (state) =>
  state.cartItems.reduce((total, item) => total + item.price * item.qty, 0);

export default useCartStore;
