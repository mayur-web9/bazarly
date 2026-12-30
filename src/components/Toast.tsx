import { useToast } from "../context/ToastContext";

export function Toast() {
  const { toast } = useToast();

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className="toast">
          <span className="toast-dot" aria-hidden="true" />
          {toast.message}
        </div>
      )}
    </div>
  );
}
