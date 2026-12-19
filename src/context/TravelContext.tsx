import React, { createContext, useContext, useEffect, useState } from 'react';
import { DESTINATIONS } from '../data/destinations';
import {
  INITIAL_DEMO_BOOKINGS,
  INITIAL_DEMO_ENQUIRIES,
  INITIAL_DEMO_REVIEWS,
} from '../data/demoData';
import type {
  BookingRecord,
  Destination,
  EnquiryRecord,
  ReviewRecord,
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
}

const TravelContext = createContext<TravelContextValue | undefined>(undefined);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS);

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

  useEffect(() => {
    try {
      localStorage.setItem('kunals_travel_bookings', JSON.stringify(bookings));
    } catch {
      // ignore storage quota errors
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
      id: `KT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status:
        bookingData.mode === 'Custom Trip Planning'
          ? 'Planning In Progress (Demo)'
          : 'Confirmed (Demo)',
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: BookingRecord['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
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
  };

  const addEnquiry = (enquiryData: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>) => {
    const newEnq: EnquiryRecord = {
      ...enquiryData,
      id: `ENQ-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'New (Demo)',
    };
    setEnquiries((prev) => [newEnq, ...prev]);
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
