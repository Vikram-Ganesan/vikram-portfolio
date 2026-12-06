import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useEffect, useId, useRef } from 'react';
import type { MouseEvent } from 'react';
import type { ModalProps } from './modal-types';

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog fixed left-1/2 top-1/2 m-0 flex max-h-[min(85svh,46rem)] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-border-strong bg-surface-primary p-0 text-ink shadow-[0_24px_70px_rgba(2,8,23,0.42)] backdrop:bg-black/75 backdrop:backdrop-blur-md"
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : 'Dialog'}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="flex shrink-0 items-start justify-between gap-6 border-b border-line px-6 py-4 sm:px-8">
        {title ? (
          <h2 id={titleId} className="font-display text-2xl font-semibold">
            {title}
          </h2>
        ) : (
          <span />
        )}
        <button
          className="grid size-10 shrink-0 place-items-center rounded-control text-muted transition-colors hover:bg-surface-secondary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <CloseRoundedIcon aria-hidden="true" />
        </button>
      </div>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-6 py-5 sm:px-8">{children}</div>
      <div className="flex shrink-0 justify-end border-t border-line px-6 py-3 sm:px-8">
        <button
          className="min-h-10 rounded-control border border-line px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          type="button"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
