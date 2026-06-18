import { useState, useEffect } from "react";
import { Booking } from "../types";
import { CheckSquare, Square, Check, AlertCircle, Sparkles, MapPin, Calendar, Clock, Copy, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BookingReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSimulateBooking?: () => void; // Allow user to click to generate a mock booking for testing!
}

export default function BookingReminderModal({
  isOpen,
  onClose,
  booking,
  onSimulateBooking
}: BookingReminderModalProps) {
  // Prep Checklist Item States
  const [checklist, setChecklist] = useState({
    cleanCanvas: false,
    clearTable: false,
    noResidualOils: false,
    comfortVentilation: false,
    phoneAccessible: false,
  });

  const [copied, setCopied] = useState(false);

  // Auto-reset check lists when modal opens
  useEffect(() => {
    if (isOpen) {
      setChecklist({
        cleanCanvas: false,
        clearTable: false,
        noResidualOils: false,
        comfortVentilation: false,
        phoneAccessible: false,
      });
      setCopied(false);
    }
  }, [isOpen, booking]);

  const toggleItem = (key: keyof typeof checklist) => {
    setChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const allChecked = Object.values(checklist).every(v => v);

  const handleCopyInstructions = () => {
    const text = `✨ Neetu Nails & Lashes Doorstep Prep Guide ✨
-----------------------------------------
1. Clean Canvas: Old polishes/extensions removed.
2. Setup Area: A clean flat table with chairs near 2 empty power plug points.
3. No Residual Oils: Hands and face thoroughly washed.
4. Comfort Vent: Quiet room with mild air ventilation.
5. Phone Accessible: Sound turned up so Neetu can coordinate.

Looking forward to your doorstep aesthetic session!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop screen overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/70 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-[#FCFAF7] rounded-[32px] w-full max-w-lg border border-gold-200 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col text-[#1A1A1A]"
          >
            {/* Elegant Header Accent Banner */}
            <div className="bg-gradient-to-r from-gold-700 via-gold-600 to-rose-600 text-white p-6 relative">
              <div className="absolute right-6 top-6 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] uppercase font-bold tracking-widest border border-white/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-300 fill-current animate-pulse" /> 24h Prep Assistant
              </div>
              <h3 className="font-serif text-2xl font-bold leading-tight">Your Session Preparation</h3>
              <p className="text-white/80 text-xs mt-1.5 font-light">Follow our simple checklist to prepare your home space for the technician's arrival.</p>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-7 space-y-6 overflow-y-auto flex-1">
              {/* Conditional Rendering: If active booking exists, display summary */}
              {booking ? (
                <div className="p-4.5 rounded-2xl bg-white border border-rose-100 space-y-3.5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-gold-400" />
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-600 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        Upcoming Session Confirmed
                      </span>
                      <h4 className="font-serif font-bold text-stone-900 text-sm mt-1">{booking.serviceName}</h4>
                    </div>
                    <span className="text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded-sm font-bold border border-rose-100">
                      ID: {booking.id}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 border-t border-stone-100 pt-3">
                    <div className="space-y-1">
                      <span className="text-[9px] text-stone-400 uppercase font-medium block">Date</span>
                      <p className="text-xs font-bold text-stone-800 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gold-600" /> {booking.date}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-stone-400 uppercase font-medium block">Time Slot</span>
                      <p className="text-xs font-bold text-stone-800 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gold-600" /> {booking.timeSlot}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-stone-400 uppercase font-medium block">Region Area</span>
                      <p className="text-xs font-bold text-stone-800 flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-gold-500" /> {booking.city}
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-50 rounded-xl p-2.5 text-[10px] text-stone-500 text-left border border-stone-100 flex gap-2 items-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Your artist, Neetu, has sterilized all toolsets. Arrival time holds a grace buffer of ±10 mins.</span>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-white border border-gold-100 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-stone-800">No Booking Within 24hr Detected</p>
                    <p className="text-[11px] text-stone-400 leading-normal">
                      We're displaying the general doorstep preparation rules for your educational reference! Tap below to create an instant mock appointment to test this system trigger.
                    </p>
                  </div>
                  {onSimulateBooking && (
                    <button
                      onClick={onSimulateBooking}
                      className="px-4 py-2 bg-gold-50 hover:bg-gold-100 rounded-xl text-gold-700 text-[10px] uppercase tracking-widest font-bold transition-all border border-gold-200"
                    >
                      🚀 Simulate Today's Session
                    </button>
                  )}
                </div>
              )}

              {/* Interactive Checklist Area */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase text-gold-600 tracking-wider block">How to Prepare (Technician Prep Checklist)</span>
                
                {/* Item 1 */}
                <button
                  onClick={() => toggleItem("cleanCanvas")}
                  className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    checklist.cleanCanvas
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-stone-200/60 hover:border-gold-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {checklist.cleanCanvas ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 fill-emerald-100/30" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-stone-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <strong className={`block text-xs font-bold tracking-tight ${checklist.cleanCanvas ? "text-emerald-800 line-through" : "text-stone-900"}`}>
                      1. Clean Canvas Preparation
                    </strong>
                    <span className="text-[11px] text-stone-500 leading-relaxed block">
                      Remove older nail polish or heavy eyelash mascara completely before the appointment starts to secure swift application.
                    </span>
                  </div>
                </button>

                {/* Item 2 */}
                <button
                  onClick={() => toggleItem("clearTable")}
                  className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    checklist.clearTable
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-stone-200/60 hover:border-gold-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {checklist.clearTable ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 fill-emerald-100/30" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-stone-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <strong className={`block text-xs font-bold tracking-tight ${checklist.clearTable ? "text-emerald-800 line-through" : "text-stone-900"}`}>
                      2. Setup Workspace Table Area
                    </strong>
                    <span className="text-[11px] text-stone-500 leading-relaxed block">
                      Provide a clean, flat, well-lit desk with table space + chairs placed near at least 2 active wall charging ports (used for UV lamps and sterilizer sets).
                    </span>
                  </div>
                </button>

                {/* Item 3 */}
                <button
                  onClick={() => toggleItem("noResidualOils")}
                  className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    checklist.noResidualOils
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-stone-200/60 hover:border-gold-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {checklist.noResidualOils ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 fill-emerald-100/30" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-stone-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <strong className={`block text-xs font-bold tracking-tight ${checklist.noResidualOils ? "text-emerald-800 line-through" : "text-stone-900"}`}>
                      3. Wash Off Residual Oils
                    </strong>
                    <span className="text-[11px] text-stone-500 leading-relaxed block">
                      Thoroughly wash face or hands with gentle soap beforehand. Natural oils prevent professional adhesive agents from curing in optimal time frames.
                    </span>
                  </div>
                </button>

                {/* Item 4 */}
                <button
                  onClick={() => toggleItem("comfortVentilation")}
                  className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    checklist.comfortVentilation
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-stone-200/60 hover:border-gold-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {checklist.comfortVentilation ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 fill-emerald-100/30" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-stone-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <strong className={`block text-xs font-bold tracking-tight ${checklist.comfortVentilation ? "text-emerald-800 line-through" : "text-stone-900"}`}>
                      4. Air Draft ventilation (Fumes Alert)
                    </strong>
                    <span className="text-[11px] text-stone-500 leading-relaxed block">
                      Prepare a quiet room space with normal fresh air ventilation (highly specialized eyelash gels might emit faint sterile fumes).
                    </span>
                  </div>
                </button>

                {/* Item 5 */}
                <button
                  onClick={() => toggleItem("phoneAccessible")}
                  className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    checklist.phoneAccessible
                      ? "bg-emerald-50/40 border-emerald-200"
                      : "bg-white border-stone-200/60 hover:border-gold-300"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {checklist.phoneAccessible ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-600 fill-emerald-100/30" />
                    ) : (
                      <Square className="w-4.5 h-4.5 text-stone-400" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <strong className={`block text-xs font-bold tracking-tight ${checklist.phoneAccessible ? "text-emerald-800 line-through" : "text-stone-900"}`}>
                      5. Accessible Doorstep Contact
                    </strong>
                    <span className="text-[11px] text-stone-500 leading-relaxed block">
                      Keep your mobile handset unmuted. Neetu or companion artists will ring you on doorstep entrance to secure the building route patterns.
                    </span>
                  </div>
                </button>
              </div>

              {/* Checklist Dynamic Progress Alert */}
              <AnimatePresence>
                {allChecked && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1 text-emerald-800"
                  >
                    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500 text-white font-bold text-xs mx-auto animate-bounce mb-1">
                      ✓
                    </div>
                    <strong className="block text-xs uppercase tracking-wider font-extrabold text-emerald-800">
                      ✨ You're Fully Prepped!
                    </strong>
                    <p className="text-[10px] text-emerald-600 leading-normal">
                      Excellent workspace coordinates. Your flat surface is correctly tuned for custom nail contour, laying out safe conditions for lead artist Neetu!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Bar */}
            <div className="p-6 bg-stone-50 border-t border-stone-100/80 flex flex-col sm:flex-row gap-2.5 justify-between">
              <button
                onClick={handleCopyInstructions}
                className="px-4.5 py-3 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 focus:outline-hidden"
              >
                <Copy className="w-3.5 h-3.5 text-gold-600" />
                {copied ? "Copied!" : "Copy Directions"}
              </button>

              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl text-white font-bold text-xs tracking-wider uppercase bg-stone-900 hover:bg-stone-800 transition-all flex items-center justify-center gap-1 focus:outline-hidden cursor-pointer"
              >
                {allChecked ? "All Prepped, Close" : "I'll Complete Prep"}
                <ArrowRight className="w-3.5 h-3.5 block" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
