export type CategoryId =
  | 'trekking'
  | 'temples'
  | 'mountains'
  | 'beaches'
  | 'waterfalls'
  | 'historical'
  | 'wildlife'
  | 'luxury'
  | 'spiritual'
  | 'maharashtra'
  | 'unique';

export type TravellerType = 'Family' | 'Couple' | 'Group' | 'Solo';

export type PackageType =
  | 'Adventure'
  | 'Trekking'
  | 'Pilgrimage'
  | 'Heritage'
  | 'Luxury'
  | 'Wildlife'
  | 'Beach'
  | 'Cultural';

export type RoomType =
  | 'Standard Room'
  | 'Deluxe Valley/City View'
  | 'Luxury Suite'
  | 'Heritage Villa / Cottage'
  | 'Alpine Tent / Eco Camp';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  coverImage: string;
  iconName: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string;
  meals: string;
}

export interface HotelOption {
  id: string;
  name: string;
  tier: '3-Star Comfort' | '4-Star Boutique' | '5-Star Luxury' | 'Heritage / Camp';
  priceAddonPerNight: number;
  amenities: string[];
}

export interface TransportOption {
  id: string;
  mode: string;
  description: string;
  pricePerPerson: number;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  categoryId: CategoryId;
  categoryName: string;
  tagline: string;
  description: string;
  image: string;
  bannerImage: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  durationDays: number;
  bestTime: string;
  bookingPrice: number; // Sample Full Tour Booking Price (INR / person)
  planningPrice: number; // Sample Custom Trip-Planning Fee (INR / trip)
  travellerTypes: TravellerType[];
  packageTypes: PackageType[];
  highlights: string[];
  itinerary: ItineraryDay[];
  hotelOptions: HotelOption[];
  transportOptions: TransportOption[];
  featured?: boolean;
  active?: boolean;
}

export interface BookingRecord {
  id: string;
  mode: 'Full Tour Booking' | 'Custom Trip Planning';
  destinationId: string;
  destinationName: string;
  state: string;
  categoryName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  travelDate: string;
  durationDays: number;
  adults: number;
  children: number;
  roomType: RoomType;
  roomsCount: number;
  travellerType: TravellerType;
  hotelTier: string;
  transportMode: string;
  specialRequests?: string;
  totalPrice: number;
  status: 'Confirmed (Demo)' | 'Pending Review (Demo)' | 'Planning In Progress (Demo)';
  createdAt: string;
}

export interface ReviewRecord {
  id: string;
  destinationId?: string;
  destinationName: string;
  author: string;
  city: string;
  travellerType: TravellerType;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  destinationInterest: string;
  travellerType: TravellerType;
  message: string;
  createdAt: string;
  status: 'New (Demo)' | 'Responded (Demo)';
}
