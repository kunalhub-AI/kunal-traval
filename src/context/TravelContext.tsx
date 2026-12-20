import React, { createContext, useContext, useEffect, useState } from 'react';
import { DESTINATIONS } from '../data/destinations';
import {
  INITIAL_DEMO_BOOKINGS,
  INITIAL_DEMO_ENQUIRIES,
  INITIAL_DEMO_REVIEWS,
} from '../data/demoData';
import { supabase } from '../lib/supabase';
import type {
  BookingRecord,
  Destination,
  EnquiryRecord,
  PaymentStatus,
  ReviewRecord,
  RoomType,
  TravellerType,
} from '../types/travel';

interface BookingModalState {
  isOpen: boolean;
  destination: Destination | null;
  initialMode: 'Full Tour Booking' | 'Custom Trip Planning';
}

interface TravelContextValue {
  destinations: Destination[];
  toggleDestinationFeatured: (id: string) => void;
  toggleDestinationActive: (id: string) => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>) => BookingRecord;
  updateBookingStatus: (id: string, status: BookingRecord['status']) => void;
  compareList: Destination[];
  toggleCompare: (dest: Destination) => void;
  clearCompare: () => void;
  reviews: ReviewRecord[];
  addReview: (review: Omit<ReviewRecord, 'id' | 'date'>) => void;
  enquiries: EnquiryRecord[];
  addEnquiry: (enquiry: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>) => void;
  bookingModal: BookingModalState;
  openBookingModal: (
    destination: Destination,
    mode?: 'Full Tour Booking' | 'Custom Trip Planning'
  ) => void;
  closeBookingModal: () => void;
  dbConnected: boolean;
}

const TravelContext = createContext<TravelContextValue | undefined>(undefined);

interface DbBookingRow {
  id: string;
  mode: 'Full Tour Booking' | 'Custom Trip Planning';
  destination_id: string;
  destination_name: string;
  state: string;
  category_name: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  travel_date: string;
  duration_days: number;
  adults: number;
  children: number;
  room_type: RoomType;
  rooms_count: number;
  traveller_type: TravellerType;
  hotel_tier: string;
  transport_mode: string;
  special_requests: string | null;
  total_price: number;
  status: BookingRecord['status'];
  payment_status: PaymentStatus;
  utr_number: string | null;
  receipt_number: string | null;
  payment_submitted_at: string | null;
  verified_at: string | null;
  created_at: string;
}

interface DbEnquiryRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination_interest: string;
  traveller_type: TravellerType;
  message: string;
  status: EnquiryRecord['status'];
  created_at: string;
}

interface DbReviewRow {
  id: string;
  destination_id: string | null;
  destination_name: string;
  author: string;
  city: string;
  traveller_type: TravellerType;
  rating: number;
  title: string;
  comment: string;
  review_date: string;
}

function mapDbBooking(row: DbBookingRow): BookingRecord {
  return {
    id: row.id,
    mode: row.mode,
    destinationId: row.destination_id,
    destinationName: row.destination_name,
    state: row.state,
    categoryName: row.category_name,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerPhone: row.customer_phone,
    travelDate: row.travel_date,
    durationDays: row.duration_days,
    adults: row.adults,
    children: row.children,
    roomType: row.room_type,
    roomsCount: row.rooms_count,
    travellerType: row.traveller_type,
    hotelTier: row.hotel_tier,
    transportMode: row.transport_mode,
    specialRequests: row.special_requests ?? undefined,
    totalPrice: Number(row.total_price),
    status: row.status,
    paymentStatus: row.payment_status,
    utrNumber: row.utr_number ?? undefined,
    receiptNumber: row.receipt_number ?? undefined,
    paymentSubmittedAt: row.payment_submitted_at ?? undefined,
    verifiedAt: row.verified_at ?? undefined,
    createdAt: row.created_at,
  };
}

function mapDbEnquiry(row: DbEnquiryRow): EnquiryRecord {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    destinationInterest: row.destination_interest,
    travellerType: row.traveller_type,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
  };
}

function mapDbReview(row: DbReviewRow): ReviewRecord {
  return {
    id: row.id,
    destinationId: row.destination_id ?? undefined,
    destinationName: row.destination_name,
    author: row.author,
    city: row.city,
    travellerType: row.traveller_type,
    rating: Number(row.rating),
    title: row.title,
    comment: row.comment,
    date: row.review_date,
  };
}

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS);
  const [dbConnected, setDbConnected] = useState(Boolean(supabase));

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('kunals_travel_bookings');
      return saved ? JSON.parse(saved) : INITIAL_DEMO_BOOKINGS;
    } catch {
      return INITIAL_DEMO_BOOKINGS;
    }
  });

  const [reviews, setReviews] = useState<ReviewRecord[]>(() => {
    try {
      const saved = localStorage.getItem('kunals_travel_reviews');
      return saved ? JSON.parse(saved) : INITIAL_DEMO_REVIEWS;
    } catch {
      return INITIAL_DEMO_REVIEWS;
    }
  });

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem('kunals_travel_enquiries');
      return saved ? JSON.parse(saved) : INITIAL_DEMO_ENQUIRIES;
    } catch {
      return INITIAL_DEMO_ENQUIRIES;
    }
  });

  const [compareList, setCompareList] = useState<Destination[]>([]);
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    destination: null,
    initialMode: 'Full Tour Booking',
  });

  // Hydrate live records from Supabase on mount (open public website access)
  useEffect(() => {
    if (!supabase) return;
    let active = true;

    (async () => {
      try {
        const [bRes, eRes, rRes] = await Promise.all([
          supabase.from('bookings').select('*').order('created_at', { ascending: false }),
          supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
          supabase.from('reviews').select('*').order('created_at', { ascending: false }),
        ]);

        if (!active) return;

        if (!bRes.error && bRes.data) {
          setDbConnected(true);
          const dbBookings = (bRes.data as DbBookingRow[]).map(mapDbBooking);
          if (dbBookings.length > 0) setBookings(dbBookings);
        }
        if (!eRes.error && eRes.data) {
          const dbEnquiries = (eRes.data as DbEnquiryRow[]).map(mapDbEnquiry);
          if (dbEnquiries.length > 0) setEnquiries(dbEnquiries);
        }
        if (!rRes.error && rRes.data) {
          const dbReviews = (rRes.data as DbReviewRow[]).map(mapDbReview);
          if (dbReviews.length > 0) setReviews([...dbReviews, ...INITIAL_DEMO_REVIEWS]);
        }
      } catch (err) {
        console.error('Supabase sync error:', err);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_bookings', JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_reviews', JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_enquiries', JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  const toggleDestinationFeatured = (id: string) => {
    setDestinations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, featured: !d.featured } : d))
    );
  };

  const toggleDestinationActive = (id: string) => {
    setDestinations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, active: !d.active } : d))
    );
  };

  const addBooking = (
    bookingData: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>
  ): BookingRecord => {
    const newBooking: BookingRecord = {
      ...bookingData,
      id: `KT-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending Review (Demo)',
      paymentStatus: 'Awaiting Payment',
    };
    setBookings((prev) => [newBooking, ...prev]);

    if (supabase) {
      supabase
        .from('bookings')
        .insert({
          id: newBooking.id,
          user_id: null,
          mode: newBooking.mode,
          destination_id: newBooking.destinationId,
          destination_name: newBooking.destinationName,
          state: newBooking.state,
          category_name: newBooking.categoryName,
          customer_name: newBooking.customerName,
          customer_email: newBooking.customerEmail,
          customer_phone: newBooking.customerPhone,
          travel_date: newBooking.travelDate,
          duration_days: newBooking.durationDays,
          adults: newBooking.adults,
          children: newBooking.children,
          room_type: newBooking.roomType,
          rooms_count: newBooking.roomsCount,
          traveller_type: newBooking.travellerType,
          hotel_tier: newBooking.hotelTier,
          transport_mode: newBooking.transportMode,
          special_requests: newBooking.specialRequests ?? null,
          total_price: newBooking.totalPrice,
          status: newBooking.status,
          payment_status: newBooking.paymentStatus,
        })
        .then(({ error }) => {
          if (error) console.error('Supabase booking insert error:', error.message);
        });
    }

    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingRecord['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    if (supabase) {
      supabase
        .from('bookings')
        .update({ status })
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.error('Supabase status update error:', error.message);
        });
    }
  };

  const toggleCompare = (dest: Destination) => {
    setCompareList((prev) => {
      const exists = prev.some((d) => d.id === dest.id);
      if (exists) return prev.filter((d) => d.id !== dest.id);
      if (prev.length >= 3) {
        return [...prev.slice(1), dest];
      }
      return [...prev, dest];
    });
  };

  const clearCompare = () => setCompareList([]);

  const addReview = (reviewData: Omit<ReviewRecord, 'id' | 'date'>) => {
    const newReview: ReviewRecord = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    };
    setReviews((prev) => [newReview, ...prev]);

    if (supabase) {
      supabase
        .from('reviews')
        .insert({
          id: newReview.id,
          destination_id: newReview.destinationId ?? null,
          destination_name: newReview.destinationName,
          author: newReview.author,
          city: newReview.city,
          traveller_type: newReview.travellerType,
          rating: newReview.rating,
          title: newReview.title,
          comment: newReview.comment,
          review_date: newReview.date,
        })
        .then(({ error }) => {
          if (error) console.error('Supabase review insert error:', error.message);
        });
    }
  };

  const addEnquiry = (enquiryData: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>) => {
    const newEnq: EnquiryRecord = {
      ...enquiryData,
      id: `ENQ-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'New (Demo)',
    };
    setEnquiries((prev) => [newEnq, ...prev]);

    if (supabase) {
      supabase
        .from('enquiries')
        .insert({
          id: newEnq.id,
          name: newEnq.name,
          email: newEnq.email,
          phone: newEnq.phone,
          destination_interest: newEnq.destinationInterest,
          traveller_type: newEnq.travellerType,
          message: newEnq.message,
          status: newEnq.status,
        })
        .then(({ error }) => {
          if (error) console.error('Supabase enquiry insert error:', error.message);
        });
    }
  };

  const openBookingModal = (
    destination: Destination,
    mode: 'Full Tour Booking' | 'Custom Trip Planning' = 'Full Tour Booking'
  ) => {
    setBookingModal({ isOpen: true, destination, initialMode: mode });
  };

  const closeBookingModal = () => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <TravelContext.Provider
      value={{
        destinations,
        toggleDestinationFeatured,
        toggleDestinationActive,
        bookings,
        addBooking,
        updateBookingStatus,
        compareList,
        toggleCompare,
        clearCompare,
        reviews,
        addReview,
        enquiries,
        addEnquiry,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        dbConnected,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = (): TravelContextValue => {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used inside TravelProvider');
  return ctx;
};
