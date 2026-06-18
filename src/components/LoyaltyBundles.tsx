import React, { useState, useMemo } from "react";
import { SERVICES } from "../data";
import { Booking, Service } from "../types";
import { 
  Sparkles, Award, Star, Search, ShieldCheck, Gift, Check, ArrowRight, 
  Coins, Sparkle, User, Calendar, BookOpen, Clock, AlertCircle, RefreshCw 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  bookings: Booking[];
  triggerBooking: (serviceId: string) => void;
  onAddSampleBooking?: (booking: Booking) => void;
}

// Robust helper to parse first price integer from range string
export function parsePrice(priceStr: string): number {
  if (!priceStr) return 0;
  const firstPart = priceStr.split("-")[0].replace(/[^0-9]/g, "");
  const value = parseInt(firstPart, 10);
  return isNaN(value) ? 0 : value;
}

export default function LoyaltyBundles({ bookings, triggerBooking, onAddSampleBooking }: Props) {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [activeSegment, setActiveSegment] = useState<"bundles" | "loyalty">("bundles");
  const [searchError, setSearchError] = useState<string>("");

  // Demo user data creation
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoServiceId, setDemoServiceId] = useState(SERVICES[0].id);
  const [demoFeedback, setDemoFeedback] = useState("");

  // Filter package bundles
  const packageServices = useMemo(() => {
    return SERVICES.filter(s => s.category === "package");
  }, []);

  // Calculate Loyalty details based on search criteria
  const loyaltyResult = useMemo(() => {
    if (!hasSearched || !phoneNumber.trim()) return null;

    const trimmed = phoneNumber.trim().replace(/\s+/g, "").toLowerCase();
    
    // Find matching bookings
    const userBookings = bookings.filter(b => {
      const matchPhone = b.customerPhone.replace(/\s+/g, "").toLowerCase().includes(trimmed);
      const matchEmail = b.customerEmail.toLowerCase().includes(trimmed);
      return matchPhone || matchEmail;
    });

    if (userBookings.length === 0) {
      return { found: false, bookings: [] };
    }

    // Calculate spendings from approved or completed bookings
    // Standard system bookings counts completed/approved as valid spending
    const eligibleBookings = userBookings.filter(b => b.status === "completed" || b.status === "approved");
    
    let totalSpent = 0;
    eligibleBookings.forEach(b => {
      const parentService = SERVICES.find(s => s.id === b.serviceId);
      const originalPrice = parentService ? parsePrice(parentService.priceRange) : 2000;
      totalSpent += originalPrice;
    });

    // Define tiers
    let tier: "Bronze" | "Silver" | "Gold" | "Platinum" = "Bronze";
    let multiplier = 1.0;
    let benefit = "Earns 1 Point for every ₹10 spent. Unlock 1.2x multiplier at ₹5,000!";
    let bgGradient = "from-[#B45309] to-[#D97706]"; // bronze warm copper
    let nextTierThreshold = 5000;
    let nextTierLabel = "Silver";

    if (totalSpent > 25000) {
      tier = "Platinum";
      multiplier = 2.0;
      benefit = "2.0x Extra Points Multiplier. Complimentary hand massage, premium doorstep touchups, & direct VIP hotline.";
      bgGradient = "from-[#4C1D95] via-[#6D28D9] to-[#8B5CF6]"; // shimmer velvet purple
      nextTierThreshold = 25000;
      nextTierLabel = "";
    } else if (totalSpent > 15000) {
      tier = "Gold";
      multiplier = 1.5;
      benefit = "1.5x Premium Points Multiplier. Priority weekend salon slots & free signature rhinestone embellishment.";
      bgGradient = "from-[#A16207] via-[#D4AF37] to-[#BE185D]"; // royal premium golden gold-rose
      nextTierThreshold = 25000;
      nextTierLabel = "Platinum";
    } else if (totalSpent > 5000) {
      tier = "Silver";
      multiplier = 1.2;
      benefit = "1.2x Silver Multiplier. Free expert hydration nail treatment counseling session on your next booking.";
      bgGradient = "from-[#6B7280] via-[#9CA3AF] to-[#D1D5DB]"; // sleek metallic sliver gradient
      nextTierThreshold = 15000;
      nextTierLabel = "Gold";
    }

    // Points calculation: 1 base point per ₹10 spent * tier multiplier
    const rawPointsEarned = Math.floor((totalSpent / 10) * multiplier);
    
    // Deduct redeemed points
    let pointsRedeemed = 0;
    userBookings.forEach(b => {
      if (b.pointsRedeemed) {
        pointsRedeemed += b.pointsRedeemed;
      }
    });

    const activePoints = Math.max(0, rawPointsEarned - pointsRedeemed);

    return {
      found: true,
      customerName: userBookings[0].customerName,
      customerPhone: userBookings[0].customerPhone,
      customerEmail: userBookings[0].customerEmail,
      bookings: userBookings,
      eligibleBookings,
      totalSpent,
      tier,
      multiplier,
      benefit,
      bgGradient,
      pointsEarned: rawPointsEarned,
      pointsRedeemed,
      activePoints,
      nextTierThreshold,
      nextTierLabel
    };
  }, [phoneNumber, hasSearched, bookings]);

  const handleSearchLoyalty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      setSearchError("Please input an email or mobile phone digit string.");
      return;
    }
    setSearchError("");
    setHasSearched(true);
  };

  const createSampleBooking = () => {
    if (!demoName || !demoPhone || !demoEmail) {
      alert("Please fill in Name, Phone and Email to register a sample completed booking!");
      return;
    }

    if (!onAddSampleBooking) return;

    const sampleService = SERVICES.find(s => s.id === demoServiceId) || SERVICES[0];
    const originalPrice = parsePrice(sampleService.priceRange);

    const bookingId = `SAMPLE-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      id: bookingId,
      customerName: demoName,
      customerPhone: demoPhone,
      customerEmail: demoEmail,
      city: "Rishikesh",
      serviceId: sampleService.id,
      serviceName: sampleService.name,
      date: new Date().toISOString().split("T")[0],
      timeSlot: "12:30 PM",
      status: "completed", // Instantly completed to earn loyalty points!
      createdAt: new Date().toISOString(),
      notes: "Sample completed booking formulated for instant evaluation.",
      pointsEarned: Math.floor(originalPrice / 10)
    };

    onAddSampleBooking(newBooking);
    setPhoneNumber(demoPhone);
    setHasSearched(true);
    setDemoFeedback(`Successfully logged a completed ₹${originalPrice.toLocaleString()} booking for ${demoName}! Search points below.`);
    setTimeout(() => setDemoFeedback(""), 6000);
  };

  return (
    <div className="space-y-12">
      {/* Switch Header tabs */}
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/5 px-4.5 py-1.5 rounded-full border border-[#D4AF37]/20">
          💅 VIP Exclusives
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
          Bundled Packages & Loyalty Lounge
        </h2>
        <p className="text-[#78716C] text-sm max-w-lg">
          Unveil exceptional handcrafted beauty bundles at exclusive rates, and unlock spectacular reward points back on every single doorstep service.
        </p>

        {/* Navigation Selector */}
        <div className="inline-flex bg-stone-100 p-1.5 rounded-2xl border border-[#F1EFE9] shadow-xs mt-3">
          <button
            id="btn-nav-bundles"
            onClick={() => setActiveSegment("bundles")}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeSegment === "bundles"
                ? "bg-white text-[#D4AF37] shadow-sm font-extrabold"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            Luxury Bundled Packages
          </button>
          <button
            id="btn-nav-loyalty"
            onClick={() => setActiveSegment("loyalty")}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeSegment === "loyalty"
                ? "bg-white text-[#D4AF37] shadow-sm font-extrabold"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            VIP Loyalty Program
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* SUBSEGMENT 1: PACKAGES MENU */}
        {activeSegment === "bundles" && (
          <motion.div
            key="segment-bundles"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packageServices.map((pkg, idx) => {
                const isBridal = pkg.id.includes("bridal");
                return (
                  <div
                    key={pkg.id}
                    id={`bundle-card-${pkg.id}`}
                    className={`bg-white rounded-[32px] overflow-hidden border transition-all duration-500 flex flex-col justify-between shadow-xs hover:shadow-xl hover:translate-y-[-4px] ${
                      isBridal ? "border-[#D4AF37] ring-1 ring-[#D4AF37]/20" : "border-[#F1EFE9]"
                    }`}
                  >
                    {/* Visual Asset Header */}
                    <div className="relative aspect-[4/3] bg-stone-100">
                      <img
                        src={pkg.imageUrl}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {isBridal && (
                        <span className="absolute top-4 right-4 bg-[#D4AF37] text-white font-extrabold text-[9px] tracking-widest px-3 py-1 rounded-full uppercase shadow-xs flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-white fill-current" /> Hot Package
                        </span>
                      )}
                      <span className="absolute bottom-4 left-4 bg-stone-950/80 backdrop-blur-xs text-[#FAF6F5] font-bold text-[10px] tracking-widest px-3 py-1 rounded-md uppercase">
                        Bundle Pack
                      </span>
                    </div>

                    {/* Description Details */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <h3 className="font-serif text-xl font-bold text-[#1A1A1A] leading-snug">
                          {pkg.name}
                        </h3>
                        <p className="text-stone-500 text-xs leading-relaxed min-h-[50px]">
                          {pkg.description}
                        </p>

                        {/* Combined elements showcase */}
                        <div className="space-y-2 bg-stone-50/70 p-4 rounded-2xl border border-[#F1EFE9]">
                          <span className="text-[10px] font-bold text-[#A8A29E] uppercase tracking-wider block">
                            Included Studio Treatments
                          </span>
                          {pkg.benefits.map((benefit, bidx) => (
                            <div key={bidx} className="flex items-start gap-2.5 text-xs">
                              <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="text-stone-700 font-medium">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pricing and Action Footer */}
                      <div className="border-t border-[#F1EFE9] pt-5 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-stone-400 block uppercase font-bold tracking-wider">
                            Special Bundled Rate
                          </span>
                          <span className="text-[#D4AF37] font-extrabold text-2xl tracking-tight">
                            {pkg.priceRange}
                          </span>
                          {isBridal ? (
                            <span className="text-[9px] text-[#A8A29E] block mt-0.5 font-semibold">
                              Save over ₹1,600!
                            </span>
                          ) : (
                            <span className="text-[9px] text-[#A8A29E] block mt-0.5 font-semibold">
                              Special Package pricing.
                            </span>
                          )}
                        </div>

                        <div className="text-right space-y-2">
                          <div className="flex items-center gap-1 text-[10px] text-stone-400 justify-end font-semibold">
                            <Clock className="w-3 h-3" /> {pkg.duration}
                          </div>
                          <button
                            id={`btn-book-${pkg.id}`}
                            onClick={() => triggerBooking(pkg.id)}
                            className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs ${
                              isBridal
                                ? "bg-[#D4AF37] text-white hover:bg-[#c29d2b] shadow-md hover:shadow-lg"
                                : "bg-[#1A1A1A] text-white hover:bg-stone-850"
                            }`}
                          >
                            Book Suite
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Loyalty Prompt Banner */}
            <div className="max-w-4xl mx-auto rounded-3xl bg-[#FFFDFB] border border-[#D4AF37]/30 p-8 shadow-xs flex flex-col md:flex-row justify-between items-center gap-6 text-left">
              <div className="space-y-2">
                <span className="text-xs uppercase text-[#D4AF37] font-bold tracking-widest block">
                  💫 Unlimited Rewards Await
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                  Earn Loyalty Cash Back Points on These Bundles!
                </h3>
                <p className="text-stone-500 text-xs max-w-xl leading-relaxed">
                  Booking the "Bridal Ready Lash & Nail Couture Duo" earns you direct points worth up to ₹640, accelerating your progress directly to the coveted <strong>Silver VIP Status</strong> tier matching luxury benefits.
                </p>
              </div>
              <button
                id="btn-goto-loyalty"
                onClick={() => setActiveSegment("loyalty")}
                className="px-6 py-3.5 bg-stone-100 hover:bg-[#D4AF37]/10 text-stone-700 hover:text-[#D4AF37] border border-[#F1EFE9] text-xs uppercase tracking-widest font-bold rounded-xl transition-all uppercase shrink-0"
              >
                Inspect Rewards Lounge ➔
              </button>
            </div>
          </motion.div>
        )}

        {/* SUBSEGMENT 2: LOYALTY CLUB */}
        {activeSegment === "loyalty" && (
          <motion.div
            key="segment-loyalty"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-12 max-w-4xl mx-auto"
          >
            {/* Loyalty Checker Form */}
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-[#F1EFE9] shadow-md space-y-6">
              <div className="text-center space-y-2">
                <Award className="w-10 h-10 text-[#D4AF37] mx-auto" />
                <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Your Digital VIP Loyalty Card</h3>
                <p className="text-stone-450 text-xs">
                  Lookup your telephone number or email from current bookings to access your points database.
                </p>
              </div>

              <form onSubmit={handleSearchLoyalty} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Enter phone (e.g. +91 98765 43210) or card email..."
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      setHasSearched(false);
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-[#F1EFE9] rounded-xl text-xs focus:outline-hidden focus:border-[#D4AF37] bg-stone-50/50 focus:bg-white text-stone-850"
                  />
                </div>
                <button
                  id="btn-search-rewards"
                  type="submit"
                  className="bg-[#D4AF37] hover:bg-[#c29d2b] py-3 px-6 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Retrieve Balance
                </button>
              </form>
              
              {searchError && (
                <p className="text-[#E11D48] text-xs text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {searchError}
                </p>
              )}

              {/* Loyalty search results */}
              <AnimatePresence mode="wait">
                {hasSearched && loyaltyResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="pt-4 border-t border-[#F1EFE9]"
                  >
                    {loyaltyResult.found ? (
                      <div className="space-y-8">
                        {/* Elite Card Render */}
                        <div className={`p-6 rounded-[28px] text-white bg-gradient-to-br ${loyaltyResult.bgGradient} relative overflow-hidden shadow-lg border border-white/10`}>
                          {/* Absolute background patterns */}
                          <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", backgroundSize: "20px 20px" }} />
                          <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-3xl" />
                          <div className="absolute top-6 right-6 font-serif tracking-widest text-[#FFFDFB]/60 font-extrabold text-[10px]">
                            NEETU CLUB MEMBER
                          </div>

                          <div className="flex flex-col justify-between min-h-[140px] relative z-10">
                            <div>
                              <span className="text-[10px] uppercase font-bold tracking-widest text-[#FAF6F5]/70 block">
                                Elite VIP Tier
                              </span>
                              <h4 className="font-serif text-2xl font-black mt-1 flex items-center gap-2">
                                <Sparkle className="w-6 h-6 animate-spin-slow text-yellow-200 fill-current" /> {loyaltyResult.tier} Status
                              </h4>
                              <p className="text-[11px] text-[#FAF6F5]/80 mt-1">
                                Eligible for {loyaltyResult.multiplier}x Reward multiplier
                              </p>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 border-t border-white/25 pt-4">
                              <div>
                                <span className="text-[9px] uppercase tracking-wider text-white/70 block">Cardholder</span>
                                <span className="font-bold text-xs truncate block">{loyaltyResult.customerName}</span>
                              </div>
                              <div>
                                <span className="text-[9px] uppercase tracking-wider text-white/70 block">Active Balance</span>
                                <span className="font-extrabold text-sm block flex items-center gap-1 text-yellow-200">
                                  <Coins className="w-4 h-4 shrink-0 text-yellow-200" /> {loyaltyResult.activePoints} pts
                                </span>
                              </div>
                              <div>
                                <span className="text-[9px] uppercase tracking-wider text-white/70 block">Total Spendings</span>
                                <span className="font-bold text-xs block">₹{loyaltyResult.totalSpent.toLocaleString()}</span>
                              </div>
                              <div>
                                <span className="text-[9px] uppercase tracking-wider text-white/70 block">Lifetime Earned</span>
                                <span className="font-bold text-xs block">{loyaltyResult.pointsEarned} pts</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Progress and Tier benefits details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-50/50 p-6 rounded-3xl border border-[#F1EFE9]">
                          <div className="space-y-4">
                            <h4 className="font-bold text-[#1A1A1A] text-xs uppercase tracking-wider flex items-center gap-1.5 text-[#D4AF37]">
                              <Gift className="w-4 h-4" /> Next Tier Milestones
                            </h4>
                            
                            {loyaltyResult.nextTierLabel ? (
                              <div className="space-y-2">
                                <div className="flex justify-between text-xs font-semibold">
                                  <span className="text-stone-500">Progress to {loyaltyResult.nextTierLabel}</span>
                                  <span className="text-stone-700">₹{loyaltyResult.totalSpent} / ₹{loyaltyResult.nextTierThreshold}</span>
                                </div>
                                <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-[#D4AF37] h-full rounded-full transition-all duration-1000" 
                                    style={{ width: `${Math.min(100, (loyaltyResult.totalSpent / loyaltyResult.nextTierThreshold) * 100)}%` }}
                                  />
                                </div>
                                <p className="text-[10px] text-stone-400 mt-1 leading-relaxed">
                                  Spend alternative ₹{(loyaltyResult.nextTierThreshold - loyaltyResult.totalSpent).toLocaleString()} more on any bookings to unlock premium {loyaltyResult.nextTierLabel} multiplying rates and benefits.
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-1.5 p-3.5 rounded-xl bg-[#FFFDFB] border border-[#D4AF37]/30">
                                <span className="font-bold text-xs text-[#D4AF37] flex items-center gap-1">👑 Platinum Emperor Status Achieved</span>
                                <p className="text-[10px] text-stone-500 leading-relaxed">
                                  Congratulations! You have obtained our pinnacle status tier. You receive absolute maximum points-back multipliers of 2.0x, alongside priorities and mystery annual beauty gifts.
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-bold text-[#1A1A1A] text-xs uppercase tracking-wider text-stone-700">
                              Active Tier Benefits
                            </h4>
                            <div className="p-4 rounded-2xl bg-white border border-[#F1EFE9]">
                              <p className="text-stone-700 text-xs font-semibold">
                                {loyaltyResult.benefit}
                              </p>
                              <div className="text-[10px] text-stone-400 mt-3 border-t border-stone-100 pt-2 font-medium">
                                * To redeem points for a discount: enter your registered phone or email in the Booking form checkout to claim instant discounts during slot scheduling.
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* past bookings list */}
                        <div className="space-y-3">
                          <h4 className="font-bold text-stone-800 text-xs uppercase tracking-wider">
                            Bookings History (Loyalty Log)
                          </h4>
                          <div className="overflow-x-auto rounded-xl border border-[#F1EFE9] bg-white">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead className="bg-stone-50 border-b border-[#F1EFE9] text-stone-500 font-bold uppercase tracking-wider">
                                <tr>
                                  <th className="px-5 py-3">Book ID / date</th>
                                  <th className="px-5 py-3">Service Name</th>
                                  <th className="px-5 py-3">Status</th>
                                  <th className="px-5 py-3 text-right">Points Earned/Details</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#F1EFE9] text-stone-600">
                                {loyaltyResult.bookings.map((book) => {
                                  const srv = SERVICES.find(s => s.id === book.serviceId);
                                  const originalPrice = srv ? parsePrice(srv.priceRange) : 2000;
                                  const isEligible = book.status === "completed" || book.status === "approved";
                                  const pts = isEligible ? Math.floor(originalPrice / 10) : 0;
                                  return (
                                    <tr key={book.id} className="hover:bg-stone-50/50">
                                      <td className="px-5 py-3 font-semibold text-stone-900">
                                        <div>{book.id}</div>
                                        <div className="text-[9px] text-[#A8A29E] font-medium">{book.date}</div>
                                      </td>
                                      <td className="px-5 py-3 font-medium">{book.serviceName}</td>
                                      <td className="px-5 py-3">
                                        <span className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase ${
                                          book.status === "completed" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                                          book.status === "approved" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                                          book.status === "rejected" ? "bg-[#FFF0F3] text-[#E11D48] border border-rose-100" :
                                          "bg-amber-50 text-amber-600 border border-amber-100"
                                        }`}>
                                          {book.status}
                                        </span>
                                      </td>
                                      <td className="px-5 py-3 text-right font-bold text-stone-800">
                                        {isEligible ? (
                                          <span className="text-[#D4AF37] flex items-center justify-end gap-1 font-extrabold text-[11px]">
                                            + {pts} pts <Coins className="w-3.5 h-3.5" />
                                          </span>
                                        ) : (
                                          <span className="text-stone-400 text-[10px] font-semibold italic">Points Pending completion</span>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-8 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
                        <User className="w-10 h-10 text-stone-400 mx-auto" />
                        <h4 className="font-serif text-base font-bold text-stone-850 mt-3">No Active Customer File Found</h4>
                        <p className="text-stone-500 text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
                          We didn't find any approved or completed bookings matching <strong className="text-[#D4AF37]">"{phoneNumber}"</strong>.
                        </p>
                        <p className="text-stone-400 text-[10px] mt-1 max-w-xs mx-auto">
                          Note: Newly added raw bookings display in 'Pending Mode' and earn active points after Neetu updates their status to Completeness or Active Schedule in her Admin tab.
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simulated Live Customer Generator Block for Easy Testing! */}
            <div className="bg-[#FFFDFB] rounded-[32px] p-6 sm:p-8 border border-[#D4AF37]/35 shadow-sm space-y-6">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                  🛠️ Developer Sandbox Helper
                </span>
                <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">
                  Simulate a Completed Past Booking
                </h4>
                <p className="text-stone-500 text-xs">
                  Easily record a mock "completed" service for any contact to instantly test point tier progression, loyalty cards, and progress metrics!
                </p>
              </div>

              {demoFeedback && (
                <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-xl border border-emerald-200 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> {demoFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-stone-500 block">Customer Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Manjot Singh"
                    value={demoName}
                    onChange={(e) => setDemoName(e.target.value)}
                    className="w-full px-3 py-2 border border-[#F1EFE9] rounded-xl text-xs bg-white text-stone-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-stone-500 block">Phone Number (Test key)</label>
                  <input
                    type="text"
                    placeholder="e.g. 987654321"
                    value={demoPhone}
                    onChange={(e) => setDemoPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-[#F1EFE9] rounded-xl text-xs bg-white text-stone-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-stone-500 block">Email</label>
                  <input
                    type="email"
                    placeholder="e.g. manjot@mail.com"
                    value={demoEmail}
                    onChange={(e) => setDemoEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-[#F1EFE9] rounded-xl text-xs bg-white text-stone-800"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
                <div className="w-full sm:w-auto">
                  <label className="text-[10px] font-bold uppercase text-stone-500 block pb-1">Treatment Performed</label>
                  <select
                    value={demoServiceId}
                    onChange={(e) => setDemoServiceId(e.target.value)}
                    className="px-3 py-2 border border-[#F1EFE9] rounded-xl text-xs bg-white text-stone-800 w-full sm:w-80 font-medium"
                  >
                    {SERVICES.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        {srv.name} ({srv.priceRange})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={createSampleBooking}
                  className="w-full sm:w-auto mt-4 sm:mt-0 font-bold text-xs uppercase tracking-wider bg-[#1A1A1A] hover:bg-black text-white px-6 py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Force Completed Booking
                </button>
              </div>
            </div>

            {/* Loyalty Guidelines details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#F1EFE9] pt-10">
              <div className="space-y-3">
                <h4 className="font-serif text-lg font-bold text-stone-900">How VIP Loyalty Accumulates</h4>
                <p className="text-stone-500 text-xs leading-relaxed">
                  We believe luxury is a relationship. For every ₹10 spent, you earn 1 structural Point. You can redeem these points at checkouts to secure direct numeric discounts offline (10 points = ₹1).
                </p>
                <div className="space-y-2 pt-2">
                  {[
                    { tier: "Bronze (Base)", range: "Spend up to ₹5,000", mult: "1.0x Base point accumulation" },
                    { tier: "Silver Status", range: "Spend ₹5,001 - ₹15,000", mult: "1.2x points rate + complimentary hydration advice" },
                    { tier: "Gold Status", range: "Spend ₹15,001 - ₹25,000", mult: "1.5x premium rate + priority slots & Free rhinestones" },
                    { tier: "Platinum Status", range: "Spend above ₹25,000", mult: "2.0x legendary rate + hand massage voucher" }
                  ].map((level, lidx) => (
                    <div key={lidx} className="flex justify-between items-center text-xs p-2.5 rounded-xl border border-stone-50 bg-stone-50/50">
                      <div>
                        <strong className="text-stone-800">{level.tier}</strong>
                        <span className="text-stone-400 text-[10px] block font-medium">{level.range}</span>
                      </div>
                      <span className="text-[#D4AF37] font-bold text-[11px]">{level.mult}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-stone-900">Points Redemption Guide</h4>
                <div className="space-y-3 p-5 rounded-[22px] bg-white border border-[#F1EFE9] text-xs text-stone-500 leading-relaxed">
                  <p>
                    <strong>Redeeming is seamless:</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-stone-600">
                    <li>Open standard <strong>"Book Appointment"</strong> or the treatment modal helper.</li>
                    <li>Inside step 3 (Contact Information), insert your primary registered telephone or email.</li>
                    <li>The form will scan and display your live wallet balance instantly.</li>
                    <li>Tick the checkbox <strong>"Redeem wallet balance for discount"</strong> to apply the deduction instantly!</li>
                    <li>We deduct your points and register your special booking with the computed discount.</li>
                  </ol>
                  <p className="text-[10px] text-stone-400 pt-1">
                    * Minimum redemption requires at least 150 points. Redemption rates are strictly 10 points = ₹1 off.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
