import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl animate-fadeIn scale-in">
        <div className="bg-white shadow-xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
            <button onClick={onClose} className="rounded-xl p-2 text-zinc-500 hover:bg-white/80 hover:text-ink" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
