import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReviewCard from "./components/ReviewCard";
import InteractiveGallery from "./components/InteractiveGallery";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import BookingForm from "./components/BookingForm";
import AdminDashboard from "./components/AdminDashboard";
import LoyaltyBundles from "./components/LoyaltyBundles";
import BookingReminderModal from "./components/BookingReminderModal";

import { SERVICES, REVIEWS, BEFORE_AFTER_PAIRS, INITIAL_BOOKINGS } from "./data";
import { Booking, BookingStatus, Service } from "./types";
import { 
  Sparkles, Star, MapPin, Calendar, Clock, ShieldCheck, Phone, Check, 
  BookOpen, Heart, ArrowRight, Instagram, MessageSquare, AlertCircle, Info, Mail
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedPreServiceId, setSelectedPreServiceId] = useState<string>("");
  const [isBookModalOpen, setIsBookModalOpen] = useState<boolean>(false);
  const [selectedCity, setSelectedCity] = useState<"All" | "Rishikesh" | "Dehradun" | "Haridwar">("All");
  const [onlyShowAvailable, setOnlyShowAvailable] = useState<boolean>(false);
  const [isReminderOpen, setIsReminderOpen] = useState<boolean>(false);

  // Initialize offline-first booking persistence store
  useEffect(() => {
    const saved = localStorage.getItem("neetu_studio_bookings");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings(INITIAL_BOOKINGS);
      }
    } else {
      setBookings(INITIAL_BOOKINGS);
      localStorage.setItem("neetu_studio_bookings", JSON.stringify(INITIAL_BOOKINGS));
    }
  }, []);

  const saveBookings = (updatedList: Booking[]) => {
    setBookings(updatedList);
    localStorage.setItem("neetu_studio_bookings", JSON.stringify(updatedList));
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    const updated = [newBooking, ...bookings];
    saveBookings(updated);
  };

  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    saveBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    saveBookings(updated);
  };

  const triggerDirectBooking = (serviceId: string) => {
    setSelectedPreServiceId(serviceId);
    setIsBookModalOpen(true);
  };

  const getUpcomingBooking = (): Booking | null => {
    const todayStr = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    return bookings.find(b => 
      (b.status === "approved" || b.status === "pending") && 
      (b.date === todayStr || b.date === tomorrowStr)
    ) || null;
  };

  useEffect(() => {
    if (bookings.length > 0) {
      const upcoming = getUpcomingBooking();
      const hasAlertedThisSession = sessionStorage.getItem("neetu_studio_upcoming_alerted");
      if (upcoming && !hasAlertedThisSession) {
        setIsReminderOpen(true);
        sessionStorage.setItem("neetu_studio_upcoming_alerted", "true");
      }
    }
  }, [bookings]);

  const simulateTodaysBooking = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newB: Booking = {
      id: `B-REMIND-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: "Riya Rawat",
      customerPhone: "+91 98765 43210",
      customerEmail: "riya.rawat@test.com",
      city: "Rishikesh",
      serviceId: "gel-extensions",
      serviceName: "Luxury Gel Nail Extensions",
      date: todayStr,
      timeSlot: "11:00 AM",
      status: "approved",
      message: "Need a light baby pink chrome finish.",
      createdAt: new Date().toISOString()
    };
    const updated = [newB, ...bookings];
    saveBookings(updated);
    setIsReminderOpen(true);
  };

  const defaultWAUrl = "https://wa.me/916396766025?text=Hi%20Neetu%2C%20I%3Fwould%20like%2520to%2520book%20a%2520nail%2Flashes%20appointment.";

  return (
    <div id="website-scroller" className="min-h-screen flex flex-col bg-[#FAF6F5]">
      
      {/* Premium Luxury Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenBooking={() => { setSelectedPreServiceId(""); setIsBookModalOpen(true); }} 
      />

      {/* Main Body with Slide and Fade transitions */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME SCREEN */}
          {activeTab === "home" && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="space-y-20 font-sans"
            >
              {/* Dynamic Hero banner */}
              <div id="hero-banner" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gold-100 shadow-xl relative overflow-hidden">
                {/* Decorative absolute element background */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-linear-to-bl from-rose-100/50 via-gold-50/20 to-transparent rounded-full -mr-20 -mt-20 blur-3xl" />
                
                {/* Visual Typography */}
                <div className="lg:col-span-7 space-y-6 relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gold-50 text-gold-700 border border-gold-200 uppercase tracking-widest uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Doorstep Luxury Beauty
                  </span>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
                    Luxury Nails & Lashes <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold-400 to-rose-400 font-extrabold text-glow-gold">
                      At Your Doorstep
                    </span>
                  </h1>
                  <p className="text-stone-600 font-medium text-sm sm:text-base leading-relaxed max-w-xl">
                    Experience elite custom nail extensions, hand-sculpted acrylics, bridal couture designs, and wispy Russian eyelashes directly in Rishikesh, Dehradun, and Haridwar.
                  </p>

                  {/* Call-to-actions */}
                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                    <button
                      onClick={() => { setSelectedPreServiceId(""); setIsBookModalOpen(true); }}
                      className="gold-shine-effect px-8 py-4 rounded-xl text-white font-bold bg-gold-600 hover:bg-gold-700 text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-4 h-4" /> Book Appointment
                    </button>
                    <a
                      href={defaultWAUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 rounded-xl text-stone-700 font-bold bg-white hover:bg-stone-50 text-xs uppercase tracking-widest border border-stone-200 transition-all flex items-center justify-center gap-2 shadow-xs"
                    >
                      <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
                        <path d="M12.008.01c-6.611 0-11.948 5.338-11.948 11.99 0 2.097.546 4.142 1.587 5.946L0 24l6.19-1.625c1.751.953 3.719 1.454 5.724 1.455 6.613 0 11.949-5.34 11.949-11.997A11.953 11.953 0 0 0 12.008.01zm0 21.99c-1.8 0-3.5-.5-5-1.4l-1.1-.3-1 2.22.3-13.7L3.808 6.8c-1.8 1.8-2.8 4.2-2.8 6.8 0 5.4 4.4 9.7 9.8 9.7 1.4 0 2.9-.45 4.5-1.42z" />
                      </svg>
                      WhatsApp Consultation
                    </a>
                  </div>

                  {/* Trust Factors */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-100">
                    <div>
                      <span className="block font-serif text-2xl font-bold text-gold-700">5.0 ★</span>
                      <span className="text-[10px] uppercase font-bold text-stone-450 tracking-wider">Google Rating</span>
                    </div>
                    <div>
                      <span className="block font-serif text-2xl font-bold text-stone-900">Doorstep</span>
                      <span className="text-[10px] uppercase font-bold text-stone-450 tracking-wider">At-Home Salon</span>
                    </div>
                    <div>
                      <span className="block font-serif text-2xl font-bold text-stone-900">Certified</span>
                      <span className="text-[10px] uppercase font-bold text-stone-450 tracking-wider">Specialist Artist</span>
                    </div>
                    <div>
                      <span className="block font-serif text-2xl font-bold text-stone-900">3 Cities</span>
                      <span className="text-[10px] uppercase font-bold text-stone-450 tracking-wider">UK Service Area</span>
                    </div>
                  </div>
                </div>

                {/* Hero Side Collage */}
                <div className="lg:col-span-5 relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80"
                    alt="Boutique Nail Salon Aesthetic Rishikesh"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white text-xs space-y-1.5">
                    <span className="text-gold-300 font-bold tracking-widest text-[10px] uppercase block">Neetu Work Showcase</span>
                    <h4 className="font-serif text-lg font-medium leading-tight">"Custom rose chrome nails designed for a Dehradun bride."</h4>
                  </div>
                </div>
              </div>

              {/* Service Areas Section */}
              <div className="text-center space-y-10">
                <div className="space-y-2 max-w-lg mx-auto">
                  <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Premium Doorstep Regions</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Our Luxury Service Areas</h2>
                  <p className="text-stone-500 text-sm">We arrive prepared with fully sanitized studio boxes, pristine lamps, UV tools, and premium builder polishes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { city: "Rishikesh", desc: "Serving Tapovan, Muni Ki Reti, Shyampur, and nearby areas. Ideal for Ganga-view brides." },
                    { city: "Dehradun", desc: "Serving Rajpur Road, Jakhan, GMS Road, Sahastradhara, and premium resorts." },
                    { city: "Haridwar", desc: "Serving Jwalapur, Har Ki Pauri, Kankhal, and Ranipur locations." }
                  ].map((dest, idx) => (
                    <div 
                      key={dest.city}
                      className="bg-white rounded-3xl p-6 border border-gold-100 shadow-xs hover:border-gold-300 hover:shadow-md transition-all duration-300 space-y-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center font-serif text-xl font-bold">
                        0{idx + 1}
                      </div>
                      <div className="text-left space-y-2">
                        <h4 className="font-serif text-xl font-bold text-stone-900">{dest.city}</h4>
                        <p className="text-stone-500 text-xs min-h-[40px] leading-relaxed">{dest.desc}</p>
                        <button
                          onClick={() => {
                            setSelectedCity(dest.city as any);
                            setActiveTab("services");
                            setTimeout(() => {
                              const el = document.getElementById("services-menu-header");
                              if (el) el.scrollIntoView({ behavior: "smooth" });
                            }, 100);
                          }}
                          className="text-[10px] font-bold text-gold-600 tracking-wider flex items-center gap-1 group cursor-pointer pt-2 text-left hover:text-gold-700 transition-colors focus:outline-hidden"
                        >
                          View Treatments availability <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Before/After Transformation Highlights */}
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gold-100/60 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Visual Proof</span>
                  <h3 className="font-serif text-3xl font-bold text-stone-900">Breathtaking Transformations</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    Scroll, drag, and examine the immaculate alignments of our individual classic lashes and sculpting overlays. Neetu holds certified mastery in correcting broken foundations and short nails bed structures.
                  </p>
                  <button
                    onClick={() => setActiveTab("bridal")}
                    className="px-6 py-2.5 rounded-xl border-2 border-stone-900 text-stone-900 text-xs font-bold uppercase tracking-wider hover:bg-stone-900 hover:text-white transition-all mt-4"
                  >
                    View Bridal Portfolios
                  </button>
                </div>
                
                <div className="lg:col-span-7">
                  <BeforeAfterSlider pair={BEFORE_AFTER_PAIRS[0]} />
                </div>
              </div>

              {/* Luxury Client Testimonials Section */}
              <div className="text-center space-y-10 py-4">
                <div className="space-y-2 max-w-lg mx-auto">
                  <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Love Letters From Guests</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">What Our Clients Say</h2>
                  <p className="text-stone-500 text-sm">Read why local residents and destination brides trust lead artist Neetu for their auspicious moments.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {REVIEWS.slice(0, 3).map((rev) => (
                    <div key={rev.id} className="flex flex-col">
                      <ReviewCard review={rev} />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    onClick={() => {
                      setActiveTab("reviews");
                      setTimeout(() => {
                        const el = document.getElementById("google-reviews-panel");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                    className="px-6 py-3 bg-white hover:bg-stone-50 text-stone-850 text-xs font-extrabold uppercase tracking-widest border border-stone-200/85 rounded-xl transition-all shadow-xs inline-flex items-center gap-2 hover:border-gold-300"
                  >
                    Read All 140+ Client Stories <ArrowRight className="w-4 h-4 text-gold-600" />
                  </button>
                </div>
              </div>

              {/* Instant WhatsApp Quick Helper */}
              <div className="rounded-3xl bg-[#1c1816] text-[#dfd9d5] p-6 sm:p-10 border-t-2 border-gold-400 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold tracking-widest text-gold-450 uppercase uppercase">Talk to Artist Neetu directly</span>
                  <h3 className="font-serif text-2xl font-bold text-white leading-tight">Need a customized nail/lash art estimation?</h3>
                  <p className="text-stone-400 text-xs max-w-lg leading-relaxed">Book a quick 1-on-1 picture reference consultation with on-call service estimates before booking.</p>
                </div>

                <a
                  href={defaultWAUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl text-xs uppercase tracking-widest transition-all shadow-md hover:scale-105 inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.004.01C5.408.01.063 5.351.063 11.998c0 2.097.545 4.143 1.588 5.946L.023 24l6.19-1.625c1.75.952 3.717 1.453 5.72 1.453 6.63 0 11.97-5.341 11.97-11.996C23.903 5.351 18.57.01 12.004.01z" />
                  </svg>
                  WhatsApp Now
                </a>
              </div>

            </motion.div>
          )}

          {/* TAB 2: DETAILED TREATMENTS */}
          {activeTab === "services" && (
            <motion.div
              key="tab-services"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-12"
            >
              <div id="services-menu-header" className="text-center max-w-lg mx-auto space-y-2">
                <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Premium Treatment Menu</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Nail Artistry & Lash Contour</h2>
                <p className="text-stone-500 text-sm">Every treatment utilizes toxic-free sanitizers, imported gel coats, and soft breathable medical adhesives.</p>
              </div>

              {/* LOCATION FILTER PANEL WITH SELECTION AND TRANSITIONS */}
              <div className="max-w-xl mx-auto bg-white rounded-[28px] p-5 sm:p-6 border border-gold-200/50 space-y-4 shadow-sm text-center">
                <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-800">
                  <MapPin className="w-4 h-4 text-gold-600 animate-pulse" />
                  <span>Doorstep Service Region Filter</span>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {(["All", "Rishikesh", "Dehradun", "Haridwar"] as const).map((city) => (
                    <button
                      key={city}
                      onClick={() => setSelectedCity(city)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        selectedCity === city
                          ? "bg-gold-600 text-white shadow-md shadow-gold-600/20 scale-105 font-extrabold"
                          : "bg-stone-50 text-stone-600 hover:text-stone-900 border border-stone-200/70 hover:bg-stone-100"
                      }`}
                    >
                      {city === "All" ? "🌐 All Cities" : `📍 ${city}`}
                    </button>
                  ))}
                </div>

                {selectedCity !== "All" && (
                  <div className="flex flex-col items-center justify-center gap-2.5 pt-3 border-t border-stone-100">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={onlyShowAvailable}
                        onChange={(e) => setOnlyShowAvailable(e.target.checked)}
                        className="rounded border-stone-300 text-gold-600 focus:ring-gold-500 h-4 w-4 cursor-pointer"
                      />
                      <span className="text-xs font-bold text-stone-700 select-none group-hover:text-stone-900 transition-colors">
                        Only show treatments available in {selectedCity}
                      </span>
                    </label>
                    <p className="text-[10px] text-stone-400 italic">
                      Note: Premium packages travels are available out-of-region via custom arrangements.
                    </p>
                  </div>
                )}
              </div>

              {/* Grid lists grouped by categories and filtered/highlighted */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.filter((serv) => {
                  if (selectedCity === "All") return true;
                  if (!onlyShowAvailable) return true;
                  return !serv.cities || serv.cities.includes(selectedCity);
                }).map((serv) => {
                  const isAvailable = selectedCity === "All" || !serv.cities || serv.cities.includes(selectedCity);
                  return (
                    <div 
                      key={serv.id}
                      className={`bg-white rounded-3xl overflow-hidden transition-all duration-400 flex flex-col justify-between border ${
                        selectedCity !== "All" && isAvailable
                          ? "border-gold-400 ring-4 ring-gold-400/10 shadow-lg scale-[1.01]"
                          : selectedCity !== "All" && !isAvailable
                          ? "border-stone-200 opacity-60 saturate-50 hover:opacity-85 hover:saturate-100 hover:scale-100"
                          : "border-gold-100 shadow-xs hover:border-gold-300 hover:shadow-lg hover:scale-[1.01]"
                      }`}
                    >
                      {/* Header Photo */}
                      <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                        <img
                          src={serv.imageUrl}
                          alt={serv.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-4 left-4 bg-stone-900/85 text-white font-semibold text-[10px] tracking-widest px-3 py-1 rounded-sm uppercase">
                          {serv.category}
                        </span>

                        {/* HIGH-LIGHT BADGING FOR SERVICE LIMITATIONS */}
                        {selectedCity !== "All" && (
                          isAvailable ? (
                            <span className="absolute top-4 right-4 bg-emerald-600/90 text-white backdrop-blur-xs font-bold text-[9px] tracking-widest px-2.5 py-1 rounded-full uppercase shadow-xs flex items-center gap-1">
                              <Check className="w-3 h-3 text-white fill-current shrink-0" /> Available in {selectedCity}
                            </span>
                          ) : (
                            <span className="absolute top-4 right-4 bg-amber-600/95 text-white backdrop-blur-xs font-bold text-[9px] tracking-widest px-2.5 py-1.5 rounded-full uppercase shadow-xs">
                              ⚠️ Only {serv.cities?.join(" / ")}
                            </span>
                          )
                        )}
                      </div>

                      {/* Service description */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                          <h4 className="font-serif text-xl font-bold text-stone-900 h-14 line-clamp-2 leading-snug">{serv.name}</h4>
                          <p className="text-stone-500 text-xs leading-relaxed min-h-[48px] line-clamp-3">{serv.description}</p>
                          
                          {/* Benefits list bullet points */}
                          <div className="space-y-1.5 pt-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-450 block">Treatment Benefits</span>
                            {serv.benefits.slice(0, 3).map((bf, bidx) => (
                              <p key={bidx} className="text-stone-600 text-xs flex items-start gap-1.5 leading-tight">
                                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{bf}</span>
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="border-t border-stone-100 pt-4 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-stone-400 block uppercase font-semibold">Bespoke Fare</span>
                            <span className="text-gold-700 font-bold text-base tracking-tight">{serv.priceRange}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-stone-400 mr-2 flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {serv.duration}
                            </span>
                            <button
                              onClick={() => {
                                if (!isAvailable) {
                                  alert(`Notice: This treatment is standard service exclusive to ${serv.cities?.join(", ")}. Tap OK to proceed with our Custom Out-of-Area Travel Schedule Inquiry!`);
                                }
                                triggerDirectBooking(serv.id);
                              }}
                              className={`px-4 py-2 rounded-lg text-xs tracking-wider transition-all cursor-pointer font-bold duration-300 ${
                                isAvailable
                                  ? "bg-gold-500 hover:bg-gold-600 text-white"
                                  : "bg-stone-500 hover:bg-stone-600 text-white opacity-90"
                              }`}
                            >
                              {isAvailable ? "Book Now" : "Request Travel"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 3: BRIDAL SPECIAL SERVICES */}
          {activeTab === "bridal" && (
            <motion.div
              key="tab-bridal"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-14"
            >
              <div className="text-center max-w-lg mx-auto space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gold-50 text-gold-700 border border-gold-200 uppercase tracking-widest">
                  👑 Premium Bridal Collection
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">Royal Bridal Nails & Lashes</h2>
                <p className="text-stone-500 text-sm">Custom, wedding couture setups delivered in-home with utmost premium care on your auspicious wedding day.</p>
              </div>

              {/* Stacked comparison sliders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <BeforeAfterSlider pair={BEFORE_AFTER_PAIRS[0]} />
                <BeforeAfterSlider pair={BEFORE_AFTER_PAIRS[1]} />
              </div>

              {/* Informative details card about bridal concierge and home scheduling */}
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gold-200/60 shadow-lg space-y-6">
                <h3 className="font-serif text-2xl font-bold text-stone-900 border-b border-stone-100 pb-3">The Bridal At-Home Service Protocol</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gold-600 uppercase block tracking-widest">1. Personalized Match</span>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      Send us screenshots of your bridal dress, heavy jewelry, and nails preference. Neetu pre-maps exact custom Swarovski accents, white lace decals, and heavy gold leaf bases specifically matching your outfit.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gold-600 uppercase block tracking-widest">2. Hygiene Protocol</span>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      Every tool, drill-bit overlay, buffer block, and eyelash forceps goes through dynamic UV-chamber sterilization boxes right before your treatment. We maintain safety standards equivalent to elite high-end clinics.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gold-600 uppercase block tracking-widest">3. Double Reinforcement</span>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      We utilize dual gel base coats and custom industrial bonding agents. This protects the stone attachments, keeping them crystal-clear and flawlessly pristine throughout the intense wedding rituals and honeymoon.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => triggerDirectBooking("bridal-queen-package")}
                    className="gold-shine-effect px-8 py-4 bg-gold-600 hover:bg-gold-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md"
                  >
                    Reserve Bridal Date Choice (₹6,500+)
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB FOR VIP LOYALTY AND PACKAGES BUNDLES */}
          {activeTab === "loyalty" && (
            <motion.div
              key="tab-loyalty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-12"
            >
              <LoyaltyBundles
                bookings={bookings}
                triggerBooking={triggerDirectBooking}
                onAddSampleBooking={(sampleBooking) => {
                  const updated = [sampleBooking, ...bookings];
                  saveBookings(updated);
                }}
              />
            </motion.div>
          )}

          {/* TAB 4: GALLERY SCREEN */}
          {activeTab === "gallery" && (
            <motion.div
              key="tab-gallery"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-12"
            >
              <div className="text-center max-w-lg mx-auto space-y-2">
                <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">The Aesthetic Exhibition</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Boutique Nail Art & Lash Designs</h2>
                <p className="text-stone-500 text-sm">Scroll, tap, and filter Neetu's actual client work portfolio. Hover to zoom-in and inspect the precision lines.</p>
              </div>

              {/* Interactive Grid with Lightbox popup embedded inside */}
              <InteractiveGallery />
            </motion.div>
          )}

          {/* TAB 5: REVIEWS SCREEN */}
          {activeTab === "reviews" && (
            <motion.div
              key="tab-reviews"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-12"
            >
              <div className="text-center max-w-lg mx-auto space-y-3">
                <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Client Testimonials</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Highly Recommended (5.0 ★ Stars)</h2>
                <p className="text-stone-500 text-sm">Check raw feedback from real brides, working executives, and residents in Rishikesh and Dehradun.</p>
              </div>

              {/* Overall Google Score Display */}
              <div id="google-reviews-panel" className="max-w-md mx-auto bg-white rounded-3xl p-6 border border-gold-200/50 shadow-md flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-stone-900">5.0 Out of 5.0</h4>
                  <div className="flex gap-1.5 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-stone-400 text-xs mt-2 font-medium">Based on 140+ active Google business reviews</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center text-gold-600 font-serif text-2xl font-bold">
                  G
                </div>
              </div>

              {/* Testimonials grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {REVIEWS.map((rev) => (
                  <div key={rev.id} className="flex flex-col">
                    <ReviewCard review={rev} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 6: ABOUT OUR STORY */}
          {activeTab === "about" && (
            <motion.div
              key="tab-about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-16"
            >
              {/* Founder Story */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-6 sm:p-10 border border-gold-100 shadow-sm">
                <div className="lg:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                    alt="Founder Neetu certified beauty artist Uttarakhand"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-stone-900/80 backdrop-blur-md p-3 rounded-xl text-center border border-white/20">
                    <span className="text-white text-xs font-bold tracking-widest block">NEETU SHARMA</span>
                    <span className="text-gold-300 text-[10px] uppercase font-bold block mt-0.5">Founder & Lead Artist</span>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">The Heart of Neetu Studio</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Crafting Confidence, One Detail At A Time</h2>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    Hello, I'm Neetu, the founder and chief certified artist. My journey into high-end beauty cosmetology started with a simple belief: nails and eyelashes aren't just cosmetic choices; they provide a profound sense of self-expression, identity, and personal confidence.
                  </p>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    Prior to launching this studio, I trained extensively under globally accredited nail master technicians and hygiene professionals. I realized that a massive gap existed in Uttarakhand: clients wanted premium treatment but hated traveling long distances, especially pre-wedding.
                  </p>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    Our luxury door-step model was designed specifically to bridge this. By traveling directly with comprehensive high-gloss kits, sterile equipment boxes, and matching accents, we ensure you stay pampered in the comfort of your room.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-stone-100 pt-6">
                    <div>
                      <h4 className="font-serif font-bold text-stone-900 text-base">Accredited Master Certification</h4>
                      <p className="text-stone-450 text-xs mt-1">Certified in Advanced Russian Extension Mapping & 3D sculpting arts.</p>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-stone-900 text-base">5+ Years Professional Experience</h4>
                      <p className="text-stone-450 text-xs mt-1">Pampered over 800+ brides, travelers, and local artists safely.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Core Values values */}
              <div className="text-center space-y-8">
                <h3 className="font-serif text-2xl font-bold text-stone-900">Why Clients Choose Neetu Nails & Lashes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: "Clinical Hygiene First", desc: "Every tool is individually packed in autoclave pouches, sanitizing workspace floors thoroughly." },
                    { title: "Premium Imported Brands", desc: "We refuse cheap bulk gels. Only premium imported non-chipping non-toxic builder gel coatings used." },
                    { title: "Custom Mapping Layouts", desc: "We study your default eye shapes and finger lengths to customize width mapping flawlessly." },
                    { title: "Completely Punctual", desc: "Time is luxury. We arrive fully equipped at your doorstep exactly on the minute scheduled." }
                  ].map((val, vi) => (
                    <div key={vi} className="bg-white p-5 rounded-2xl border border-stone-200/80 hover:border-gold-300 transition-all text-left space-y-2 shadow-xs">
                      <span className="text-gold-500 font-bold font-serif">0{vi+1}.</span>
                      <h4 className="font-bold text-stone-900 text-sm">{val.title}</h4>
                      <p className="text-stone-500 text-xs leading-relaxed">{val.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 7: CONTACT DETAILS & INQUIRY FORM */}
          {activeTab === "contact" && (
            <motion.div
              key="tab-contact"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-12"
            >
              <div className="text-center max-w-lg mx-auto space-y-2">
                <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Get in Touch</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">Start Your Luxury Experience</h2>
                <p className="text-stone-500 text-sm">Send us a message or configure custom scheduling. Neetu answers inquiries within 2 hours.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Visual Location Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-stone-900 text-[#dfd9d5] p-8 rounded-3xl border-t-2 border-gold-400 space-y-6">
                    <h3 className="font-serif text-2xl font-bold text-white">Direct Contacts</h3>
                    
                    <div className="space-y-4 text-xs">
                      <div className="flex gap-3">
                        <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white block">Main Studio Venue:</strong>
                          <span className="text-stone-300 block mt-0.5">Tapovan Market Road near Ganga Valley, Rishikesh, Uttarakhand - 249192</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white block">Secure Phone Line:</strong>
                          <a href="tel:+916396766025" className="text-gold-300 font-bold block mt-0.5 hover:underline">
                            +91 63967 66025
                          </a>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white block">General Inbound Mail:</strong>
                          <span className="text-stone-300 block mt-0.5">booking@neetustudio.com</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-stone-800 pt-4 text-[11px] text-stone-400 leading-relaxed">
                      💡 <strong>Note about weddings:</strong> If planning services for larger groups (3-6 bridesmaids), please inform us 15 working days in advance to secure matching accessory supplies and multiple artists.
                    </div>
                  </div>

                  {/* Stylized custom map placeholder */}
                  <div className="bg-white rounded-3xl p-4 border border-gold-100 shadow-xs space-y-3">
                    <strong className="text-xs uppercase text-stone-500 block font-bold tracking-wider">Tapovan Headquarter Map Pins</strong>
                    <div className="h-44 rounded-xl bg-stone-100 border border-stone-200 overflow-hidden relative flex items-center justify-center text-center text-xs text-stone-500">
                      {/* Decorative elements representing map details */}
                      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(#bd9a4e 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                      <div className="space-y-1.5 relative z-10 px-4">
                        <MapPin className="w-7 h-7 text-rose-500 mx-auto animate-bounce" />
                        <span className="font-bold text-stone-850 block">Rishikesh Centerpoint Pins</span>
                        <span className="text-[10px] text-stone-400 block max-w-xs mx-auto">Covering 45km doorstep radius across Haridwar and Dehradun valleys.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Inputs - booking form itself is optimal for direct conversions! */}
                <div className="lg:col-span-7">
                  <BookingForm 
                    onBookingSuccess={handleBookingSuccess} 
                    bookings={bookings}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 8: ADMIN DESK GATEWAY */}
          {activeTab === "admin" && (
            <motion.div
              key="tab-admin"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <AdminDashboard 
                bookings={bookings} 
                onUpdateStatus={handleUpdateBookingStatus}
                onDeleteBooking={handleDeleteBooking}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating 24h Setup Prep Assistant Trigger Button on lower-left */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsReminderOpen(true)}
          className="bg-white hover:bg-stone-50 border border-gold-300 text-stone-850 px-4 py-3 sm:py-3.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_20px_rgba(189,154,78,0.25)] hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-2 font-bold tracking-wider text-[11px]"
          title="Technician Arrival Preparation Checklist Guide"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
          </span>
          📋 Doorstep Prep Guide
        </button>
      </div>

      {/* Floating Genuine Brand WhatsApp CTA Button in Bottom-Right Corner */}
      <a
        href={defaultWAUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:p-4 rounded-full shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_22px_rgba(37,211,102,0.6)] hover:scale-110 transition-all duration-300 cursor-pointer flex items-center justify-center border border-white/20"
        title="Consult Neetu on WhatsApp"
      >
        <svg className="w-6.5 h-6.5 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.004.01C5.408.01.063 5.351.063 11.998c0 2.097.545 4.143 1.588 5.946L.023 24l6.19-1.625c1.75.952 3.717 1.453 5.72 1.453 6.63 0 11.97-5.341 11.97-11.996C23.974 5.351 18.57.01 12.004.01zM18.435 17.2c-.273.766-1.354 1.4-1.859 1.49-.446.082-.9.136-2.583-.564-2.148-.89-3.535-3.076-3.642-3.218-.108-.142-.876-1.168-.876-2.228 0-1.06.554-1.578.75-1.79.197-.214.43-.267.574-.267.144 0 .287.002.414.008.13.006.305-.049.477.363.178.43.61 1.488.665 1.597.054.11.089.238.016.386-.073.148-.11.238-.22.366s-.206.242-.294.341c-.092.1-.19.21-.082.395.108.185.48.793 1.03 1.282.706.63 1.29.824 1.474.916.185.092.293.076.4-.049.108-.124.464-.539.588-.724.124-.185.247-.154.413-.092.167.062 1.053.497 1.235.59.182.091.303.136.347.214.045.077.045.449-.228 1.215z" />
        </svg>
      </a>

      {/* Booking Form Overlay Modal Dialog */}
      <AnimatePresence>
        {isBookModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookModalOpen(false)}
              className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs"
            />

            {/* Modal Body container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-4xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close marker */}
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full bg-white text-stone-800 shadow-md hover:scale-105 transition-transform flex items-center justify-center font-bold"
                title="Close"
              >
                ✕
              </button>

              <BookingForm 
                onBookingSuccess={(b) => { handleBookingSuccess(b); }} 
                preSelectedServiceId={selectedPreServiceId}
                onClose={() => setIsBookModalOpen(false)}
                bookings={bookings}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Preparation Reminder Model Checklist Overlay */}
      <BookingReminderModal
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
        booking={getUpcomingBooking()}
        onSimulateBooking={simulateTodaysBooking}
      />

      {/* Aesthetic brand footer content */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
