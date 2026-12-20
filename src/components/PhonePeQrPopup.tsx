import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Smartphone, X } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface PhonePeQrPopupProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId?: string;
  destinationName?: string;
  amount?: number;
}

export const PhonePeQrPopup: React.FC<PhonePeQrPopupProps> = ({
  isOpen,
  onClose,
  bookingId,
  destinationName,
  amount,
}) => {
  const { playSound } = useSound();
  const qrSrc = `${import.meta.env.BASE_URL}payment/phonepe-qr.jpg`;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Scan and Pay Using PhonePe"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-purple-500/45 bg-[#0e0e14] p-5 text-white shadow-[0_25px_80px_-15px_rgba(124,58,237,0.5)]"
      >
        {/* Close (X) Button */}
        <button
          type="button"
          onClick={() => {
            playSound('click');
            onClose();
          }}
          aria-label="Close payment popup"
          className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-neutral-300 transition hover:border-[#FF9800] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Heading */}
        <div className="pr-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-purple-600/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-purple-300">
            <Smartphone className="h-3 w-3" />
            PhonePe / UPI
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-white">
            Scan &amp; Pay Using PhonePe
          </h3>
          <p className="mt-0.5 text-xs font-bold tracking-wide text-[#FF9800]">
            KARAN POPAT BHANGE
          </p>
        </div>

        {/* Booking Amount Strip (if present) */}
        {(amount !== undefined || bookingId) && (
          <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3.5 py-2 text-xs">
            <div className="min-w-0">
              {destinationName && (
                <p className="truncate font-semibold text-white">{destinationName}</p>
              )}
              {bookingId && (
                <p className="font-mono text-[11px] text-neutral-400">ID: {bookingId}</p>
              )}
            </div>
            {amount !== undefined && (
              <span className="ml-2 shrink-0 text-base font-extrabold text-[#FF9800]">
                ₹{amount.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        )}

        {/* Exact Original PhonePe QR Code Image (Clear, Unobstructed & Easily Scannable) */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-purple-500/35 bg-black p-2">
          <div className="mx-auto aspect-square w-full max-w-[270px] overflow-hidden rounded-xl bg-black">
            <img
              src={qrSrc}
              alt="PhonePe QR Code - KARAN POPAT BHANGE"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Download QR Code Button */}
        <div className="mt-4 flex flex-col gap-2">
          <a
            href={qrSrc}
            download="PhonePe-QR-KARAN-POPAT-BHANGE.jpg"
            onClick={() => playSound('click')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9800] py-3 text-xs font-extrabold text-black transition hover:bg-[#ffa726]"
          >
            <Download className="h-4 w-4" />
            <span>Download QR Code</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
};
