import { useDispatch, useSelector } from "react-redux";
import { addToCart, openLoginPrompt } from "../store";

// Returns a function: adds to the cart, or opens the "please log in" popup.
export function useAddToCart() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);

  return (id) => dispatch(user ? addToCart(id) : openLoginPrompt());
}
