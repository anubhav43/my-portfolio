import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/** Built on <dialog>, so the browser handles focus and the Escape key. */
export default function Modal({ open, onClose, title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      aria-label={title}
      className="m-auto w-[min(92vw,820px)] rounded-2xl border border-line bg-deck p-0 text-mist backdrop:bg-abyss/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 md:p-7">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-xl font-bold md:text-2xl">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-lg text-snow hover:bg-raised">
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
