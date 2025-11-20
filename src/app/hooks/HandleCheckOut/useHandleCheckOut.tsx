export const useHandleCheckOut = (
  setShowCheckout: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const handleCheckout = () => {
    setShowCheckout(true);
  };

  return { handleCheckout };
};
