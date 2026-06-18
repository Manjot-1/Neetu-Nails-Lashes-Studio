import React, { useState, useMemo } from "react";
import { SERVICES, TIME_SLOTS } from "../data";
import { Service, Booking } from "../types";
import { Calendar as CalendarIcon, Clock, Sparkles, MapPin, User, Phone, Mail, Check, MessageSquare, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onBookingSuccess: (booking: Booking) => void;
  preSelectedServiceId?: string;
  onClose?: () => void;
  bookings?: Booking[];
}

function parsePrice(priceStr: string): number {
  if (!priceStr) return 0;
  const firstPart = priceStr.split("-")[0].replace(/[^0-9]/g, "");
  const value = parseInt(firstPart, 10);
  return isNaN(value) ? 0 : value;
}

export default function BookingForm({ onBookingSuccess, preSelectedServiceId, onClose, bookings }: Props) {
  const [step, setStep] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Form State
  const [selectedService, setSelectedService] = useState<Service | null>(() => {
    if (preSelectedServiceId) {
      return SERVICES.find(s => s.id === preSelectedServiceId) || null;
    }
    return null;
  });
  const [city, setCity] = useState<"Rishikesh" | "Dehradun" | "Haridwar">("Rishikesh");
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errorStatus, setErrorStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [finalBooking, setFinalBooking] = useState<Booking | null>(null);

  // Loyalty states
  const [isRedeemingLoyalty, setIsRedeemingLoyalty] = useState<boolean>(false);

  // Load all bookings dynamically
  const allBookings = useMemo(() => {
    if (bookings) return bookings;
    try {
      const saved = localStorage.getItem("neetu_studio_bookings");
      if (saved) return JSON.parse(saved) as Booking[];
    } catch (e) {}
    return [];
  }, [bookings]);

  // Lookup loyalty status as the customer is typing their email or phone number in Step 3
  const loyaltyStatus = useMemo(() => {
    if (!customerPhone.trim() && !customerEmail.trim()) return null;

    const trimmedPhone = customerPhone.trim().replace(/\s+/g, "").toLowerCase();
    const trimmedEmail = customerEmail.trim().toLowerCase();

    if (trimmedPhone.length < 5 && trimmedEmail.length < 5) return null;

    // Filter bookings matching telephone or email
    const userBookings = allBookings.filter(b => {
      const matchPhone = trimmedPhone && b.customerPhone.replace(/\s+/g, "").toLowerCase().includes(trimmedPhone);
      const matchEmail = trimmedEmail && b.customerEmail.toLowerCase().includes(trimmedEmail);
      return matchPhone || matchEmail;
    });

    if (userBookings.length === 0) return null;

    const eligibleBookings = userBookings.filter(b => b.status === "completed" || b.status === "approved");

    let totalSpent = 0;
    eligibleBookings.forEach(b => {
      const srv = SERVICES.find(s => s.id === b.serviceId);
      totalSpent += srv ? parsePrice(srv.priceRange) : 2000;
    });

    let multiplier = 1.0;
    let tier = "Bronze";
    if (totalSpent > 25000) {
      multiplier = 2.0;
      tier = "Platinum";
    } else if (totalSpent > 15000) {
      multiplier = 1.5;
      tier = "Gold";
    } else if (totalSpent > 5000) {
      multiplier = 1.2;
      tier = "Silver";
    }

    const rawPointsEarned = Math.floor((totalSpent / 10) * multiplier);

    let pointsRedeemed = 0;
    userBookings.forEach(b => {
      if (b.pointsRedeemed) {
        pointsRedeemed += b.pointsRedeemed;
      }
    });

    const activePoints = Math.max(0, rawPointsEarned - pointsRedeemed);
    const discountVal = Math.floor(activePoints / 10); // 10 points = 1 Rupee discount

    return {
      activePoints,
      discountVal,
      tier,
      customerName: userBookings[0].customerName
    };
  }, [customerPhone, customerEmail, allBookings]);

  // Filtered Services List
  const filteredServices = useMemo(() => {
    return SERVICES.filter(service => {
      const matchSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = activeCategory === "all" || service.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleNextStep = () => {
    if (step === 1 && !selectedService) {
      setErrorStatus("Please select a service before continuing.");
      return;
    }
    if (step === 2) {
      if (!city) {
        setErrorStatus("Please select your service region.");
        return;
      }
      if (!date) {
        setErrorStatus("Please select an appointment date.");
        return;
      }
      if (!timeSlot) {
        setErrorStatus("Please select a preferred time slot.");
        return;
      }
    }
    setErrorStatus("");
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setErrorStatus("");
    setStep(step - 1);
  };

  const generateWhatsAppMessage = (book: Booking) => {
    const discountText = book.discountApplied ? `\n*Loyalty Discount Applied:* ₹${book.discountApplied} (${book.pointsRedeemed} pts redeemed)` : "";
    return encodeURIComponent(
      `Hi Neetu!\n\nI would like to book a luxury beauty appointment at Neetu Nails and Lashes Studio.\n\n` +
      `*Booking ID:* ${book.id}\n` +
      `*Client Name:* ${book.customerName}\n` +
      `*Phone:* ${book.customerPhone}\n` +
      `*Service:* ${book.serviceName}\n` +
      `*City:* ${book.city} (At-Home Doorstep)\n` +
      `*Date:* ${book.date}\n` +
      `*Time Slot:* ${book.timeSlot}\n` +
      `*Notes:* ${book.notes || "None"}${discountText}\n\n` +
      `Please let me know if this slot is confirmed. Thank you!`
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail) {
      setErrorStatus("Primary booking fields (Name, Phone, Email) are mandatory.");
      return;
    }

    setIsSubmitting(true);
    setErrorStatus("");

    try {
      const priceVal = selectedService ? parsePrice(selectedService.priceRange) : 2000;
      const ptsEarned = Math.floor(priceVal / 10);
      
      const ptsRedeemed = (isRedeemingLoyalty && loyaltyStatus && loyaltyStatus.activePoints >= 150) ? loyaltyStatus.activePoints : undefined;
      const discountApplied = (isRedeemingLoyalty && loyaltyStatus && loyaltyStatus.activePoints >= 150) ? loyaltyStatus.discountVal : undefined;

      const uniqueId = `N-${Math.floor(1000 + Math.random() * 9000)}`;
      const newBooking: Booking = {
        id: uniqueId,
        customerName,
        customerPhone,
        customerEmail,
        city,
        serviceId: selectedService?.id || "custom",
        serviceName: selectedService?.name || "Custom Service Consultation",
        date,
        timeSlot,
        status: "pending",
        message: notes,
        createdAt: new Date().toISOString(),
        notes: `At-home beauty doorstep requests for ${city}.`,
        pointsEarned: ptsEarned,
        pointsRedeemed: ptsRedeemed,
        discountApplied: discountApplied
      };

      // Call success handler
      onBookingSuccess(newBooking);
      setFinalBooking(newBooking);
      setStep(4);
    } catch (err) {
      console.error(err);
      setErrorStatus("Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Min Date set to today
  const minDate = new Date().toISOString().split("T")[0];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-[32px] overflow-hidden shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] border border-[#F1EFE9]">
      {/* Golden progress indicator header */}
      {step < 4 && (
        <div className="bg-[#FDFBF9] border-b border-[#F1EFE9] p-5 sm:p-6">
          <div className="flex justify-between items-center max-w-md mx-auto">
            {[
              { num: 1, label: "Service" },
              { num: 2, label: "Schedule" },
              { num: 3, label: "Contact Details" }
            ].map((pVal) => (
              <div key={pVal.num} className="flex flex-col items-center relative flex-1 text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 ${
                  step === pVal.num 
                    ? "bg-[#D4AF37] text-white border-[#D4AF37] shadow-xs" 
                    : step > pVal.num 
                      ? "bg-emerald-500 text-white border-emerald-500" 
                      : "bg-white text-stone-400 border-[#F1EFE9]"
                }`}>
                  {step > pVal.num ? <Check className="w-4 h-4" /> : pVal.num}
                </div>
                <span className={`text-[10px] font-bold mt-1.5 uppercase tracking-wider ${
                  step === pVal.num ? "text-[#D4AF37]" : "text-stone-400"
                }`}>
                  {pVal.label}
                </span>

                {/* Linking bars */}
                {pVal.num < 3 && (
                  <div className={`hidden sm:block absolute top-[15px] left-[calc(50%+1.5rem)] right-[calc(-50%+1.5rem)] h-[2px] transition-all duration-300 ${
                    step > pVal.num ? "bg-emerald-300" : "bg-[#F1EFE9]"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="p-6 sm:p-10">
        <AnimatePresence mode="wait">
          {/* STEP 1: SERVICE CHOICE */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center max-w-lg mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF0F3] text-[#E11D48] tracking-widest uppercase mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Luxury Experience
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Select Your Luxury Experience</h3>
                <p className="text-[#78716C] text-sm mt-1">Choose from our handpicked range of specialized premium nails & lashes techniques.</p>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#FDFBF9] p-4 rounded-[20px] border border-[#F1EFE9]">
                <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
                  {["all", "nails", "lashes", "bridal", "package"].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                        activeCategory === cat
                          ? "bg-[#D4AF37] text-white"
                          : "bg-white text-[#78716C] hover:bg-stone-100 border border-[#F1EFE9]"
                      }`}
                    >
                      {cat === "package" ? "BUNDLES" : cat.toUpperCase()}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Search treatments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-1.5 text-sm bg-white rounded-xl border border-[#F1EFE9] focus:outline-hidden focus:border-[#D4AF37] w-full sm:w-64"
                />
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                {filteredServices.map(service => {
                  const isSelected = selectedService?.id === service.id;
                  return (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`flex flex-col sm:flex-row items-stretch rounded-[20px] border cursor-pointer hover:shadow-sm transition-all duration-300 overflow-hidden ${
                        isSelected 
                          ? "ring-2 ring-[#D4AF37]/80 border-[#D4AF37] bg-[#D4AF37]/5" 
                          : "border-[#F1EFE9] hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <div className="w-full sm:w-1/3 aspect-[4/3] sm:aspect-square bg-stone-100 relative">
                        <img
                          src={service.imageUrl}
                          alt={service.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2 bg-[#1A1A1A]/80 text-white text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-sm uppercase">
                          {service.category}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-serif font-bold text-[#1A1A1A] leading-snug line-clamp-1">{service.name}</h4>
                            {isSelected && <div className="w-4.5 h-4.5 rounded-full bg-[#D4AF37] text-white flex items-center justify-center shrink-0"><Check className="w-3 h-3" /></div>}
                          </div>
                          <p className="text-[#78716C] text-xs mt-1 line-clamp-2">{service.description}</p>
                        </div>
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#F1EFE9]">
                          <span className="text-[#D4AF37] font-bold text-sm tracking-tight">{service.priceRange}</span>
                          <span className="text-stone-400 text-xs flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-stone-300" /> {service.duration}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {errorStatus && (
                <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-4 h-4 shrink-0" /> {errorStatus}</p>
              )}

              {/* Actions Footer */}
              <div className="flex justify-end pt-4 border-t border-[#F1EFE9]">
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-8 py-3 rounded-xl font-bold uppercase tracking-wider text-xs text-white bg-[#D4AF37] hover:bg-[#c29d2b] shadow-xs hover:shadow-md transition-all"
                >
                  Continue to Schedule
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: REGION & DATE/TIME */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center max-w-lg mx-auto">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Choose Location & Time</h3>
                <p className="text-[#78716C] text-sm mt-1">Select your city for premium doorstep beauty service delivery and ideal calendar slot.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* City & Address Choice */}
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#78716C]">Doorstep City Area</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { val: "Rishikesh", desc: "Muni Ki Reti, Tapovan" },
                      { val: "Dehradun", desc: "Rajpur Road, Jakhan" },
                      { val: "Haridwar", desc: "Kankhal, Jwalapur" }
                    ].map((ct) => (
                      <button
                        key={ct.val}
                        type="button"
                        onClick={() => setCity(ct.val as any)}
                        className={`flex flex-col items-center justify-center p-3 rounded-[20px] border text-center transition-all ${
                          city === ct.val
                            ? "bg-[#D4AF37]/5 border-[#D4AF37]"
                            : "bg-white border-[#F1EFE9] hover:border-[#D4AF37]/40"
                        }`}
                      >
                        <MapPin className={`w-5 h-5 mb-1.5 ${city === ct.val ? "text-[#D4AF37]" : "text-stone-400"}`} />
                        <span className="text-xs font-bold text-[#1A1A1A] block">{ct.val}</span>
                        <span className="text-[9px] text-[#78716C] mt-1 line-clamp-1">{ct.desc}</span>
                      </button>
                    ))}
                  </div>

                  {/* Calendar Choice */}
                  <div className="space-y-1.5 pt-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#78716C]">Select Date</label>
                    <div className="relative">
                      <CalendarIcon className="w-5 h-5 text-stone-400 absolute left-4 top-3.5 pointer-events-none" />
                      <input
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white pl-12 pr-4 py-3 rounded-xl border border-[#F1EFE9] focus:outline-hidden focus:border-[#D4AF37] text-[#1A1A1A] text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Available Slots Select */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#78716C]">Available Time Slots</label>
                  <div className="grid grid-cols-2 gap-2.5 max-h-[200px] overflow-y-auto pr-1">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          timeSlot === slot
                            ? "bg-[#1A1A1A] border-[#1A1A1A] text-white"
                            : "bg-white border-[#F1EFE9] hover:border-[#D4AF37]/40 text-[#78716C]"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {slot}
                      </button>
                    ))}
                  </div>
                  <div className="bg-[#FDFBF9] p-4 rounded-[20px] border border-[#F1EFE9] text-[#78716C] text-xs space-y-1 mt-2">
                    <p className="font-bold text-[#D4AF37]">✨ Note on Doorstep Services</p>
                    <p className="leading-relaxed">Neetu ensures medical-grade sanitization of portable tools upon arrival. Please reserve a clear lit workspace with access to power.</p>
                  </div>
                </div>
              </div>

              {errorStatus && (
                <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-4 h-4 shrink-0" /> {errorStatus}</p>
              )}

              {/* Actions Footer */}
              <div className="flex justify-between pt-4 border-t border-[#F1EFE9]">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-600 bg-stone-50 hover:bg-stone-100 transition-all border border-[#F1EFE9]"
                >
                  Back to Service
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-8 py-3 rounded-xl font-bold uppercase tracking-wider text-xs text-white bg-[#D4AF37] hover:bg-[#c29d2b] shadow-xs hover:shadow-md transition-all"
                >
                  Confirm Slot Choice
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CONTACT FORM */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center max-w-lg mx-auto">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Your Contact Details</h3>
                <p className="text-[#78716C] text-sm mt-1">We require a secure phone line to share details, confirm addresses and track custom extensions requests.</p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4 max-w-xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#78716C]">Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-450 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Priya Rawat"
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-[#F1EFE9] rounded-xl text-sm focus:outline-hidden focus:border-[#D4AF37] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase text-[#78716C]">WhatsApp Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-450 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. +91 63967 XXXXX"
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-[#F1EFE9] rounded-xl text-sm focus:outline-hidden focus:border-[#D4AF37] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Email field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#78716C]">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-450 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="e.g. priya.rawat@test.com"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-[#F1EFE9] rounded-xl text-sm focus:outline-hidden focus:border-[#D4AF37] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Message notes */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-[#78716C]">Custom Requests / House Landmark Address</label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-stone-450 absolute left-3.5 top-3.5" />
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Share nail base shape references, brand likes, or door address direction details..."
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-[#F1EFE9] rounded-xl text-sm focus:outline-hidden focus:border-[#D4AF37] focus:bg-white"
                    />
                  </div>
                </div>

                {/* VIP LOYALTY BALANCES DISCOVERY WRAPPER */}
                {loyaltyStatus && loyaltyStatus.activePoints > 0 && (
                  <div className="p-4 rounded-2xl bg-[#FFFDFB] border border-[#D4AF37]/45 space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37] block">✨ VIP Member Detected</span>
                        <div className="text-xs font-serif font-extrabold text-stone-900">
                          Hi {loyaltyStatus.customerName || "there"}! ({loyaltyStatus.tier} Status)
                        </div>
                      </div>
                      <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-2.5 py-1 rounded-lg font-bold">
                        {loyaltyStatus.activePoints} points
                      </span>
                    </div>

                    <p className="text-[11px] text-stone-500">
                      You have an active loyalty balance worth <strong className="text-stone-850 font-bold">₹{loyaltyStatus.discountVal}</strong> off. Minimum 150 points required to redeem.
                    </p>

                    {loyaltyStatus.activePoints >= 150 ? (
                      <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/20 cursor-pointer hover:bg-[#D4AF37]/10 transition-all">
                        <input
                          id="checkbox-redeem-points"
                          type="checkbox"
                          checked={isRedeemingLoyalty}
                          onChange={(e) => setIsRedeemingLoyalty(e.target.checked)}
                          className="rounded-md border-stone-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                        />
                        <span className="text-xs font-bold text-[#D4AF37] select-none">
                          Yes! Redeem {loyaltyStatus.activePoints} points to save ₹{loyaltyStatus.discountVal} instantly
                        </span>
                      </label>
                    ) : (
                      <p className="text-[10px] text-stone-400 italic">
                        * Under 150 points. Accrue 150+ points through future sessions to unlock checkout deductions.
                      </p>
                    )}
                  </div>
                )}

                {/* Summary badge */}
                <div className="bg-[#FFFDFB] p-5 rounded-[20px] border border-[#F1EFE9] text-[#78716C] text-xs space-y-2 text-left">
                  <div className="flex justify-between border-b border-[#F1EFE9] pb-2">
                    <span className="font-bold text-[#1A1A1A]">Selected Treatment:</span>
                    <span className="font-bold text-[#D4AF37]">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#F1EFE9] pb-2">
                    <span className="font-bold text-[#1A1A1A]">Location Area:</span>
                    <span className="font-bold text-stone-800">{city} (Doorstep)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#F1EFE9] pb-2">
                    <span className="font-bold text-[#1A1A1A]">Reserved Slot:</span>
                    <span className="font-bold text-stone-800">{date} at {timeSlot}</span>
                  </div>

                  {isRedeemingLoyalty && loyaltyStatus && loyaltyStatus.activePoints >= 150 && (
                    <div className="flex justify-between border-b border-[#F1EFE9] pb-2 text-emerald-600 font-bold text-[11px]">
                      <span>VIP Loyalty Deduction ({loyaltyStatus.activePoints} pts):</span>
                      <span>- ₹{loyaltyStatus.discountVal}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm pt-1">
                    <span className="font-bold text-[#1A1A1A]">Estimated Cost:</span>
                    <span className="font-extrabold text-[#D4AF37]">
                      {isRedeemingLoyalty && loyaltyStatus && loyaltyStatus.activePoints >= 150 && selectedService
                        ? `₹${(parsePrice(selectedService.priceRange) - loyaltyStatus.discountVal).toLocaleString()}`
                        : selectedService?.priceRange || "Custom estimation"
                      }
                    </span>
                  </div>
                </div>

                {errorStatus && (
                  <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-4 h-4 shrink-0" /> {errorStatus}</p>
                )}

                {/* Submit Actions */}
                <div className="flex justify-between pt-4 border-t border-[#F1EFE9]">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-600 bg-stone-50 hover:bg-stone-100 border border-[#F1EFE9] transition-all"
                  >
                    Back to Timing
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs text-white bg-[#D4AF37] hover:bg-[#c29d2b] shadow-xs hover:shadow-md transition-all flex items-center gap-2"
                  >
                    {isSubmitting ? "Securing Slot..." : "Complete Appointment"}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 4: BOOKING SUCCESS */}
          {step === 4 && finalBooking && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                <Check className="w-8 h-8" strokeWidth={3} />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest font-bold text-emerald-600">Appointment Registered!</span>
                <h3 className="font-serif text-3xl font-bold text-[#1A1A1A]">Thank You, {finalBooking.customerName}!</h3>
                <p className="text-[#78716C] text-sm max-w-md mx-auto">
                  Your luxury treatment booking code is <span className="font-mono font-bold text-[#1A1A1A] bg-stone-100 px-2 py-0.5 rounded-md border border-[#F1EFE9]">{finalBooking.id}</span>.
                </p>
              </div>

              {/* Booking Voucher card */}
              <div className="bg-[#FFFDFB] p-6 rounded-[24px] border border-[#F1EFE9] max-w-md mx-auto text-left text-stone-705 text-sm space-y-3.5 shadow-xs">
                <h4 className="font-serif font-bold text-[#D4AF37] text-center uppercase tracking-widest border-b border-[#F1EFE9] pb-2">Treatment Ticket Details</h4>
                <div className="space-y-2">
                  <p className="flex justify-between"><span className="text-stone-500 font-medium">Boutique Service:</span> <span className="font-bold text-stone-900 text-right">{finalBooking.serviceName}</span></p>
                  <p className="flex justify-between"><span className="text-stone-500 font-medium">Doorstep Location:</span> <span className="font-bold text-stone-900">{finalBooking.city} (At-Home)</span></p>
                  <p className="flex justify-between"><span className="text-stone-500 font-medium">Appointment Date:</span> <span className="font-bold text-stone-900">{finalBooking.date}</span></p>
                  <p className="flex justify-between"><span className="text-stone-500 font-medium">Time Slot:</span> <span className="font-bold text-[#D4AF37]">{finalBooking.timeSlot}</span></p>
                  <p className="flex justify-between"><span className="text-stone-500 font-medium">Booking Status:</span> <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 border border-amber-300">Pending Approval</span></p>
                </div>
              </div>

              <div className="space-y-3 max-w-md mx-auto pt-4">
                {/* Instant WhatsApp Action Button (Highly Recommended) */}
                <a
                  href={`https://wa.me/916396766025?text=${generateWhatsAppMessage(finalBooking)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold bg-[#25D366] hover:bg-[#20ba5a] shadow-xs hover:shadow-md transition-all scale-100 hover:scale-[1.02]"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.1 1.4 4.5 1.4 5.3 0 9.7-4.3 9.7-9.7 0-2.6-1-5-2.8-6.8-1.8-1.8-4.3-2.8-6.9-2.8-5.3 0-9.7 4.3-9.7 9.7 0 1.8.5 3.5 1.4 5l-.3 1 1.1-.3z" />
                  </svg>
                  Notify Neetu on WhatsApp
                </a>

                <p className="text-stone-400 text-[11px] leading-relaxed">
                  We highly recommend tapping the button above to send a pre-filled confirmation straight to Neetu to unlock rapid approval. You can also view booking records inside the <strong>Admin Console</strong>.
                </p>

                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 text-stone-500 hover:text-stone-800 text-xs font-semibold underline mt-2"
                  >
                    Close Scheduler
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
