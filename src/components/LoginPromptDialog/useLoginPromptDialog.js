import { useDispatch, useSelector } from "react-redux";
import { closeLoginPrompt } from "../../store";

export function useLoginPromptDialog() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.loginPromptOpen);

  return { open, handleClose: () => dispatch(closeLoginPrompt()) };
}
