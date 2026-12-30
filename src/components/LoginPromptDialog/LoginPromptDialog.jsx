import { Link } from "react-router-dom";
import { useLoginPromptDialog } from "./useLoginPromptDialog";

// Small popup shown when a guest tries to add to the cart.
export default function LoginPromptDialog() {
  const { open, handleClose } = useLoginPromptDialog();

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Login required</h2>
        <p className="muted">You need to log in to add items to your cart.</p>
        <div className="actions block">
          <Link to="/login" className="btn primary" onClick={handleClose}>
            Login
          </Link>
          <button onClick={handleClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
