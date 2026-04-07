import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface CheckoutProduct {
  id: string;
  name: string;
  bonus?: string;
  price: string;
  priceRaw: number;
}

export interface CheckoutGame {
  id: string;
  name: string;
  image: string;
  accent: string;
}

export interface CheckoutPlayerData {
  accountId: string;
  serverId?: string;
  whatsapp: string;
}

export interface CheckoutPaymentMethod {
  id_method: number;
  method: string;
  category: string;
  image_url: string;
  code: string;
  fee_flat: number;
  fee_percent: string;
}

interface CheckoutState {
  game: CheckoutGame | null;
  product: CheckoutProduct | null;
  playerData: CheckoutPlayerData | null;
  paymentMethod: CheckoutPaymentMethod | null;
  setGame: (game: CheckoutGame) => void;
  setProduct: (product: CheckoutProduct) => void;
  setPlayerData: (data: CheckoutPlayerData) => void;
  setPaymentMethod: (method: CheckoutPaymentMethod) => void;
  reset: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      game: null,
      product: null,
      playerData: null,
      paymentMethod: null,
      setGame: (game) => set({ game }),
      setProduct: (product) => set({ product }),
      setPlayerData: (playerData) => set({ playerData }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      reset: () =>
        set({
          game: null,
          product: null,
          playerData: null,
          paymentMethod: null,
        }),
    }),
    {
      name: "bocilmayo-checkout",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
