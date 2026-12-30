import { useDispatch, useSelector } from "react-redux";
import { openLoginPrompt } from "../store";
import { useAddCartItem } from "./useCart";

// Returns a function: adds to the cart, or opens the "please log in" popup.
export function useAddToCart() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const addItem = useAddCartItem();

  return (productId) => (user ? addItem(productId) : dispatch(openLoginPrompt()));
}
