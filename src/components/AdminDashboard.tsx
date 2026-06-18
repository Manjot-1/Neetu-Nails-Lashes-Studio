import React, { useState, useMemo } from "react";
import { Booking, BookingStatus } from "../types";
import { ADMIN_CREDENTIALS, SERVICES } from "../data";
import { BarChart3, Calendar as CalendarIcon, Users, CheckCircle2, XCircle, Search, Clock, Key, Shield, MapPin, RefreshCw, Smartphone, TrendingUp, AlertCircle, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  bookings: Booking[];
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
}

export default function AdminDashboard({ bookings, onUpdateStatus, onDeleteBooking }: Props) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Filters and tables state
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Incorrect administrator passkey. Please check credentials.");
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  // Helper: Extract lower-bound price integer from formatted range (e.g. "₹1,800 - ₹2,400" -> 1800)
  const getBookingEstimatedValue = (booking: Booking): number => {
    const matchedService = SERVICES.find(s => s.id === booking.serviceId || s.name === booking.serviceName);
    if (!matchedService) return 2000; // Base default estimation
    const cleanStr = matchedService.priceRange.replace(/[^0-9-]/g, ""); // "1800-2400"
    const parsed = parseInt(cleanStr.split("-")[0]);
    return isNaN(parsed) ? 2000 : parsed;
  };

  // Core Analytics
  const stats = useMemo(() => {
    let total = bookings.length;
    let pending = bookings.filter(b => b.status === "pending").length;
    let approved = bookings.filter(b => b.status === "approved").length;
    let completed = bookings.filter(b => b.status === "completed").length;

    // Calculate revenue based on base price ranges of selected services
    let revenue = bookings
      .filter(b => b.status === "approved" || b.status === "completed")
      .reduce((acc, curr) => acc + getBookingEstimatedValue(curr), 0);

    // City distribution counters
    const cityCounts = { Rishikesh: 0, Dehradun: 0, Haridwar: 0 };
    bookings.forEach(b => {
      if (b.city in cityCounts) {
        cityCounts[b.city as any] += 1;
      }
    });

    return {
      total,
      pending,
      approved,
      completed,
      revenue,
      cityCounts
    };
  }, [bookings]);

  // Filtered booking records
  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      const matchSearch = 
        b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.customerPhone.includes(searchTerm) ||
        b.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchStatus = statusFilter === "all" || b.status === statusFilter;
      const matchCity = cityFilter === "all" || b.city === cityFilter;
      const matchDate = !selectedDateFilter || b.date === selectedDateFilter;

      return matchSearch && matchStatus && matchCity && matchDate;
    }).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [bookings, searchTerm, statusFilter, cityFilter, selectedDateFilter]);

  // Handle password unlock interface
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-[32px] p-8 mt-10 text-center border border-[#F1EFE9] shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)]">
        <div className="w-14 h-14 rounded-full bg-[#FFF0F3] border border-rose-100 text-[#E11D48] flex items-center justify-center mx-auto mb-4">
          <Shield className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Admin Studio Gateway</h3>
        <p className="text-[#78716C] text-sm mt-1.5 leading-relaxed">
          Admin portal of Neetu Nails & Lashes. Unlock with the default developer passkey <code className="bg-stone-100 text-[#E11D48] px-1.5 py-0.5 rounded-sm font-bold font-mono">neetuadmin123</code>.
        </p>

        <form onSubmit={handleLogin} className="mt-6 flex flex-col gap-4">
          <div className="relative">
            <Key className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="password"
              placeholder="Enter administrator passkey"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#F1EFE9] rounded-xl text-center text-sm focus:outline-hidden focus:border-[#D4AF37] bg-stone-50/50 focus:bg-white text-[#1A1A1A]"
            />
          </div>

          {authError && (
            <p className="text-[#E11D48] text-xs flex items-center gap-1 justify-center"><AlertCircle className="w-4 h-4 shrink-0" /> {authError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#D4AF37] hover:bg-[#c29d2b] py-3.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2"
          >
            Authenticate Credentials
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-200 pb-5">
        <div>
          <span className="text-xs font-bold text-gold-600 tracking-widest uppercase">Proprietor's Desk</span>
          <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">Live Artist Dashboard</h2>
          <p className="text-stone-500 text-xs mt-1">Real-time scheduling, client histories, and doorstep service coordination.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="p-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-600 transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
            Sync Database
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold"
          >
            Secure Lockout
          </button>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Bookings Card */}
        <div className="bg-white rounded-[24px] p-6 border border-[#F1EFE9] shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs text-[#78716C] uppercase font-bold tracking-wider">Total Leads</span>
            <h3 className="text-3xl font-bold text-[#1A1A1A] mt-1">{stats.total}</h3>
            <p className="text-[10px] text-stone-500 mt-1">Nails & lashes inbound queries</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#D4AF37] flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Pending Action Cards */}
        <div className="bg-white rounded-[24px] p-6 border border-[#F1EFE9] shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs text-[#78716C] uppercase font-bold tracking-wider">Awaiting Confirm</span>
            <h3 className="text-3xl font-bold text-amber-600 mt-1">{stats.pending}</h3>
            <p className="text-[10px] text-stone-500 mt-1">Needs direct approval review</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Approved Active Bookings */}
        <div className="bg-white rounded-[24px] p-6 border border-[#F1EFE9] shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs text-[#78716C] uppercase font-bold tracking-wider">Scheduled Active</span>
            <h3 className="text-3xl font-bold text-emerald-600 mt-1">{stats.approved + stats.completed}</h3>
            <p className="text-[10px] text-stone-500 mt-1">Confirmed doorstep tickets</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* Estimated Valued Revenue */}
        <div className="bg-[#FFFDFB] rounded-[24px] p-6 border border-[#D4AF37]/40 shadow-xs flex items-start justify-between">
          <div>
            <span className="text-xs text-[#78716C] uppercase font-bold tracking-wider">Est. Booking Premium</span>
            <h3 className="text-3xl font-bold text-[#D4AF37] mt-1">₹{stats.revenue.toLocaleString()}</h3>
            <p className="text-[10px] text-[#78716C] mt-1">Approved + Completed value</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* City Distribution Bar indicators */}
      <div className="bg-white rounded-[24px] p-6 border border-[#F1EFE9] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#D4AF37]" />
          <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">Booking Lead Distribution by Town Area</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(["Rishikesh", "Dehradun", "Haridwar"] as const).map(cty => {
            const count = stats.cityCounts[cty];
            const percent = stats.total > 0 ? (count / stats.total) * 100 : 0;
            return (
              <div key={cty} className="bg-stone-50 p-4 rounded-xl border border-[#F1EFE9]">
                <div className="flex justify-between items-center text-xs font-semibold pb-1.5">
                  <span className="text-[#1A1A1A] font-bold">{cty}</span>
                  <span className="text-[#D4AF37] bg-[#D4AF37]/5 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/20 font-bold">{count} lead(s)</span>
                </div>
                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden mt-1">
                  <div className="bg-[#D4AF37] h-full rounded-full transition-all" style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="bg-white rounded-[24px] p-6 border border-[#F1EFE9] shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          {/* Dynamic Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Filter names, phone numbers, or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-[#F1EFE9] rounded-xl text-xs focus:outline-hidden focus:border-[#D4AF37] text-stone-800"
            />
          </div>

          {/* Filtering pickers */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Choice */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 bg-stone-50 border border-[#F1EFE9] rounded-xl text-xs font-semibold text-stone-700 focus:border-[#D4AF37] focus:outline-hidden"
            >
              <option value="all">All States</option>
              <option value="pending">Pending Mode</option>
              <option value="approved">Approved Mode</option>
              <option value="completed">Completed Mode</option>
            </select>

            {/* City choice */}
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-3 py-2.5 bg-stone-50 border border-[#F1EFE9] rounded-xl text-xs font-semibold text-stone-700 focus:border-[#D4AF37] focus:outline-hidden"
            >
              <option value="all">All Service Cities</option>
              <option value="Rishikesh">Rishikesh Only</option>
              <option value="Dehradun">Dehradun Only</option>
              <option value="Haridwar">Haridwar Only</option>
            </select>

            {/* Calendar Filter */}
            <input
              type="date"
              value={selectedDateFilter}
              onChange={(e) => setSelectedDateFilter(e.target.value)}
              className="px-3 py-2.5 bg-stone-50 border border-[#F1EFE9] rounded-xl text-xs font-semibold text-stone-700 focus:outline-hidden focus:border-[#D4AF37]"
              title="Filter by appointment date"
            />

            {selectedDateFilter && (
              <button
                onClick={() => setSelectedDateFilter("")}
                className="px-3 py-1.5 bg-[#FFF0F3] text-[#E11D48] rounded-lg text-xs font-semibold hover:bg-rose-100 transition-colors"
              >
                Clear Date
              </button>
            )}
          </div>
        </div>

        {/* Bookings Table list */}
        <div className="overflow-x-auto rounded-[16px] border border-[#F1EFE9]">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-stone-50 uppercase tracking-wider font-bold text-stone-500 border-b border-[#F1EFE9]">
              <tr>
                <th className="px-5 py-4">Client Detail</th>
                <th className="px-5 py-4">Service Required</th>
                <th className="px-5 py-4">City / Area</th>
                <th className="px-5 py-4">Time Ticket Slot</th>
                <th className="px-5 py-4">Status Flag</th>
                <th className="px-5 py-4 text-right">Coordinate Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFE9] bg-white">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((book) => (
                  <tr key={book.id} className="hover:bg-[#D4AF37]/5 transition-colors">
                    {/* User profile info */}
                    <td className="px-5 py-4">
                      <div className="font-semibold text-stone-900 flex items-center gap-1">
                        {book.customerName}
                        <span className="text-[10px] text-stone-400 font-mono font-normal">({book.id})</span>
                      </div>
                      <div className="text-stone-500 text-[11px] flex flex-col mt-0.5">
                        <span>{book.customerPhone}</span>
                        <span>{book.customerEmail}</span>
                      </div>
                    </td>

                    {/* Service requested */}
                    <td className="px-5 py-4">
                      <div className="font-medium text-stone-800">{book.serviceName}</div>
                      {book.message && (
                        <div className="text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md mt-1 italic text-[10px] inline-block max-w-xs truncate">
                          💬 {book.message}
                        </div>
                      )}
                    </td>

                    {/* Location target details */}
                    <td className="px-5 py-4 text-stone-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span className="font-medium">{book.city}</span>
                      </div>
                      <span className="text-[10px] text-stone-400 block mt-0.5">At-Home Courier</span>
                    </td>

                    {/* Date and Timing */}
                    <td className="px-5 py-4">
                      <div className="font-semibold text-stone-850 flex items-center gap-1">
                        <CalendarIcon className="w-3.5 h-3.5 text-stone-300" />
                        {book.date}
                      </div>
                      <div className="text-[11px] text-gold-700 mt-0.5 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gold-400" />
                        {book.timeSlot}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        book.status === "approved"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : book.status === "rejected"
                            ? "bg-rose-50 text-rose-700 border-rose-300"
                            : book.status === "completed"
                              ? "bg-slate-50 text-slate-700 border-slate-300"
                              : "bg-amber-50 text-amber-700 border-amber-300 animate-pulse"
                      }`}>
                        {book.status.toUpperCase()}
                      </span>
                    </td>

                    {/* Administrative Status Actions */}
                    <td className="px-5 py-4 text-right space-x-1 whitespace-nowrap">
                      {book.status === "pending" && (
                        <>
                          {/* Approve Action */}
                          <button
                            onClick={() => onUpdateStatus(book.id, "approved")}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all inline-flex items-center gap-1"
                            title="Approve Slot"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                          </button>

                          {/* Reject Action */}
                          <button
                            onClick={() => onUpdateStatus(book.id, "rejected")}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold transition-all inline-flex items-center gap-1"
                            title="Reject"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </>
                      )}

                      {book.status === "approved" && (
                        <button
                          onClick={() => onUpdateStatus(book.id, "completed")}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white font-bold transition-all text-[11px]"
                          title="Mark Treatment Completed"
                        >
                          Mark Completed
                        </button>
                      )}

                      {/* Delete History action */}
                      <button
                        onClick={() => {
                          if (window.confirm("Move this client query to bin archive irreversibly?")) {
                            onDeleteBooking(book.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-500 rounded-md transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-stone-400 font-medium bg-stone-50/50">
                    <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-stone-300" />
                    No matched appointments in Neetu's registers currently.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
