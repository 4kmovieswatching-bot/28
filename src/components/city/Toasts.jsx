'use client';

// Small messages at the bottom of the screen. Hidden when printing.
export default function Toasts({ toasts, t }) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center gap-2 px-4 w-full max-w-md pointer-events-none print:hidden" role="status" aria-live="polite">
      {toasts.map((x) => (
        <div key={x.id} className="bg-navy-deep text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg border border-gold/40 w-full text-center">
          {t(x.key)}
        </div>
      ))}
    </div>
  );
}
