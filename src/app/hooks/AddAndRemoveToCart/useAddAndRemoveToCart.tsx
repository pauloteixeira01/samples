import { useState } from "react";

import { UseAddToCartInput } from "./types";

export const useAddAndRemoveToCart = () => {
  const [cart, setCart] = useState<UseAddToCartInput[]>([]);

  const addToCart = (sample: UseAddToCartInput) => {
    if (!cart.find((item) => item.id === sample.id)) {
      setCart([...cart, sample]);
    }
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return { addToCart, removeFromCart, cart, setCart, totalPrice };
};
