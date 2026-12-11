import { Booking } from '../types/hotel';
import { formatCurrency, formatShortDateRange } from '../utils/storage';

interface ReceiptModalProps {
  booking: Booking | null;
  onClose: () => void;
  onConfirmPayment?: (bookingId: string) => void;
}

export function ReceiptModal({ booking, onClose, onConfirmPayment }: ReceiptModalProps) {
  if (!booking) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="w-full max-w-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden">
        <div className="bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md flex items-center justify-between">
          <div>
            <span className="text-label-sm text-light-secondary-container">
              Oxford Luxury Stay · Reservation Receipt
            </span>
            <h2 id="receipt-modal-title" className="font-headline text-headline-md">
              {booking.id}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="rounded-full p-1.5 hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Guest</p>
              <p className="text-title-md text-light-on-surface">{booking.customerName}</p>
              <p className="text-body-md text-light-on-surface-variant">{booking.customerEmail}</p>
              <p className="text-body-md text-light-on-surface-variant">{booking.customerPhone}</p>
            </div>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-label-sm ${
                booking.status === 'Confirmed'
                  ? 'bg-success-container text-on-success-container'
                  : booking.status === 'Pending'
                  ? 'bg-warning-container text-on-warning-container'
                  : 'bg-light-error-container text-light-on-error-container'
              }`}
            >
              {booking.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md border-b border-light-outline-variant pb-gutter-md text-body-md">
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Suite &amp; Room</p>
              <p className="text-title-md text-light-on-surface">
                {booking.roomType} · #{booking.roomNumber}
              </p>
            </div>
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Stay Dates</p>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {formatShortDateRange(booking.checkIn, booking.checkOut)} ({booking.nights}{' '}
                {booking.nights === 1 ? 'night' : 'nights'})
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm text-body-md">
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant">
                Room Subtotal (₹{formatCurrency(booking.nightlyRate)} × {booking.nights})
              </span>
              <span className="text-light-on-surface tabular-nums">
                ₹{formatCurrency(booking.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant">Hospitality Tax (10%)</span>
              <span className="text-light-on-surface tabular-nums">
                ₹{formatCurrency(booking.tax)}
              </span>
            </div>
            <div className="pt-2 border-t border-light-outline-variant flex items-baseline justify-between">
              <span className="text-title-md text-light-on-surface">Total Amount</span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                ₹{formatCurrency(booking.totalAmount)}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                print
              </span>
              <span>Print Receipt</span>
            </button>
            {booking.status === 'Pending' && onConfirmPayment ? (
              <button
                type="button"
                onClick={() => onConfirmPayment(booking.id)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-2.5 text-label-lg hover:opacity-95"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  payments
                </span>
                <span>Complete Payment</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 text-label-lg hover:bg-light-primary-container"
              >
                <span>Done</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
