import { Dispatch, SetStateAction, useState } from "react";
import { UseAddToCartInput } from "../AddAndRemoveToCart/types";

export const useProcessPayment = (
  setCart: Dispatch<SetStateAction<UseAddToCartInput[]>>
) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const processPayment = () => {
    alert(
      "Em produção, aqui você integraria com Stripe, PayPal ou Mercado Pago!\n\nPedido processado com sucesso! 🎉"
    );
    setCart([]);
    setShowCheckout(false);
    setShowCart(false);
  };

  return {
    showCheckout,
    setShowCheckout,
    processPayment,
    showCart,
    setShowCart,
  };
};
