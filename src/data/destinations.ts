import type {
  CategoryId,
  Destination,
  HotelOption,
  ItineraryDay,
  PackageType,
  TransportOption,
  TravellerType,
} from '../types/travel';
import { CATEGORIES } from './categories';
import { DESTINATION_IMAGES } from './destinationImages';

interface RawDestination {
  name: string;
  state: string;
  categoryId: CategoryId;
  durationDays?: number;
  bookingPrice?: number;
  planningPrice?: number;
  bestTime?: string;
  tagline?: string;
  image?: string;
  featured?: boolean;
}

const CATEGORY_IMAGES: Record<CategoryId, string[]> = {
  trekking: [
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=80',
  ],
  temples: [
    'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
  ],
  mountains: [
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
  ],
  beaches: [
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
  ],
  waterfalls: [
    'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1000&q=80',
  ],
  historical: [
    'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
  ],
  wildlife: [
    'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1000&q=80',
  ],
  luxury: [
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80',
  ],
  spiritual: [
    'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1545126178-862cdb469409?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
  ],
  maharashtra: [
    'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=80',
  ],
  unique: [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80',
  ],
};

const RAW_DESTINATIONS: RawDestination[] = [
  // 1. Trekking & Hiking (10)
  { name: 'Kedarkantha', state: 'Uttarakhand', categoryId: 'trekking', durationDays: 6, bookingPrice: 11999, planningPrice: 1499, bestTime: 'Dec – Apr', featured: true },
  { name: 'Valley of Flowers', state: 'Uttarakhand', categoryId: 'trekking', durationDays: 6, bookingPrice: 13499, planningPrice: 1499, bestTime: 'Jul – Sep', featured: true },
  { name: 'Hampta Pass', state: 'Himachal Pradesh', categoryId: 'trekking', durationDays: 5, bookingPrice: 10999, planningPrice: 1299, bestTime: 'Jun – Sep' },
  { name: 'Roopkund Trek', state: 'Uttarakhand', categoryId: 'trekking', durationDays: 8, bookingPrice: 16999, planningPrice: 1799, bestTime: 'May – Jun, Sep – Oct' },
  { name: 'Harishchandragad', state: 'Maharashtra', categoryId: 'trekking', durationDays: 2, bookingPrice: 3499, planningPrice: 799, bestTime: 'Oct – Feb' },
  { name: 'Kalsubai Peak', state: 'Maharashtra', categoryId: 'trekking', durationDays: 2, bookingPrice: 2999, planningPrice: 699, bestTime: 'Sep – Mar' },
  { name: 'Rajgad Fort', state: 'Maharashtra', categoryId: 'trekking', durationDays: 2, bookingPrice: 2899, planningPrice: 699, bestTime: 'Oct – Mar' },
  { name: 'Sinhagad Fort', state: 'Maharashtra', categoryId: 'trekking', durationDays: 1, bookingPrice: 1899, planningPrice: 599, bestTime: 'Jul – Feb' },
  { name: 'Triund Trek', state: 'Himachal Pradesh', categoryId: 'trekking', durationDays: 3, bookingPrice: 5999, planningPrice: 999, bestTime: 'Mar – Jun, Sep – Dec' },
  { name: 'Sandakphu Trek', state: 'West Bengal', categoryId: 'trekking', durationDays: 7, bookingPrice: 14999, planningPrice: 1599, bestTime: 'Mar – May, Oct – Dec' },

  // 2. Famous Temples & Religious Places (15)
  { name: 'Kedarnath Temple', state: 'Uttarakhand', categoryId: 'temples', durationDays: 5, bookingPrice: 16499, planningPrice: 1699, bestTime: 'May – Jun, Sep – Oct', featured: true },
  { name: 'Badrinath Temple', state: 'Uttarakhand', categoryId: 'temples', durationDays: 5, bookingPrice: 15999, planningPrice: 1699, bestTime: 'May – Jun, Sep – Oct' },
  { name: 'Ram Mandir – Ayodhya', state: 'Uttar Pradesh', categoryId: 'temples', durationDays: 3, bookingPrice: 8999, planningPrice: 1199, bestTime: 'Oct – Mar', featured: true },
  { name: 'Kashi Vishwanath – Varanasi', state: 'Uttar Pradesh', categoryId: 'temples', durationDays: 4, bookingPrice: 11499, planningPrice: 1299, bestTime: 'Oct – Mar' },
  { name: 'Tirupati Balaji', state: 'Andhra Pradesh', categoryId: 'temples', durationDays: 3, bookingPrice: 9999, planningPrice: 1199, bestTime: 'Sep – Mar' },
  { name: 'Somnath Temple', state: 'Gujarat', categoryId: 'temples', durationDays: 3, bookingPrice: 8499, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Dwarkadhish Temple', state: 'Gujarat', categoryId: 'temples', durationDays: 3, bookingPrice: 8999, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Meenakshi Amman Temple', state: 'Tamil Nadu', categoryId: 'temples', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Jagannath Temple – Puri', state: 'Odisha', categoryId: 'temples', durationDays: 4, bookingPrice: 10499, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Golden Temple – Amritsar', state: 'Punjab', categoryId: 'temples', durationDays: 3, bookingPrice: 8999, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Shirdi Sai Baba Temple', state: 'Maharashtra', categoryId: 'temples', durationDays: 2, bookingPrice: 4999, planningPrice: 799, bestTime: 'Year-round' },
  { name: 'Trimbakeshwar Temple', state: 'Maharashtra', categoryId: 'temples', durationDays: 2, bookingPrice: 4799, planningPrice: 799, bestTime: 'Oct – Mar' },
  { name: 'Siddhivinayak Temple – Mumbai', state: 'Maharashtra', categoryId: 'temples', durationDays: 2, bookingPrice: 5499, planningPrice: 799, bestTime: 'Year-round' },
  { name: 'Mahakaleshwar Temple – Ujjain', state: 'Madhya Pradesh', categoryId: 'temples', durationDays: 3, bookingPrice: 8299, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Vaishno Devi Temple', state: 'Jammu & Kashmir', categoryId: 'temples', durationDays: 4, bookingPrice: 11999, planningPrice: 1299, bestTime: 'Mar – Nov' },

  // 3. Mountains & Hill Stations (15)
  { name: 'Manali', state: 'Himachal Pradesh', categoryId: 'mountains', durationDays: 5, bookingPrice: 14999, planningPrice: 1499, bestTime: 'Oct – Jun', featured: true },
  { name: 'Shimla', state: 'Himachal Pradesh', categoryId: 'mountains', durationDays: 4, bookingPrice: 12499, planningPrice: 1299, bestTime: 'Mar – Jun, Dec – Jan' },
  { name: 'Leh-Ladakh', state: 'Jammu & Kashmir region', categoryId: 'mountains', durationDays: 7, bookingPrice: 27999, planningPrice: 2499, bestTime: 'May – Sep', featured: true },
  { name: 'Gulmarg', state: 'Kashmir', categoryId: 'mountains', durationDays: 4, bookingPrice: 18999, planningPrice: 1799, bestTime: 'Dec – Jun' },
  { name: 'Srinagar', state: 'Kashmir', categoryId: 'mountains', durationDays: 5, bookingPrice: 19999, planningPrice: 1799, bestTime: 'Apr – Oct' },
  { name: 'Auli', state: 'Uttarakhand', categoryId: 'mountains', durationDays: 4, bookingPrice: 13999, planningPrice: 1399, bestTime: 'Dec – Mar, May – Nov' },
  { name: 'Mussoorie', state: 'Uttarakhand', categoryId: 'mountains', durationDays: 3, bookingPrice: 9999, planningPrice: 1099, bestTime: 'Mar – Jun, Sep – Nov' },
  { name: 'Nainital', state: 'Uttarakhand', categoryId: 'mountains', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Mar – Jun, Oct – Dec' },
  { name: 'Munnar', state: 'Kerala', categoryId: 'mountains', durationDays: 4, bookingPrice: 13999, planningPrice: 1399, bestTime: 'Sep – Mar' },
  { name: 'Ooty', state: 'Tamil Nadu', categoryId: 'mountains', durationDays: 4, bookingPrice: 12499, planningPrice: 1299, bestTime: 'Oct – Jun' },
  { name: 'Darjeeling', state: 'West Bengal', categoryId: 'mountains', durationDays: 4, bookingPrice: 14499, planningPrice: 1399, bestTime: 'Mar – May, Oct – Dec' },
  { name: 'Gangtok', state: 'Sikkim', categoryId: 'mountains', durationDays: 5, bookingPrice: 17499, planningPrice: 1599, bestTime: 'Mar – Jun, Sep – Dec' },
  { name: 'Tawang', state: 'Arunachal Pradesh', categoryId: 'mountains', durationDays: 6, bookingPrice: 22999, planningPrice: 1999, bestTime: 'Mar – Oct' },
  { name: 'Coorg', state: 'Karnataka', categoryId: 'mountains', durationDays: 3, bookingPrice: 10499, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Mahabaleshwar', state: 'Maharashtra', categoryId: 'mountains', durationDays: 3, bookingPrice: 7999, planningPrice: 899, bestTime: 'Oct – Jun' },

  // 4. Beaches & Islands (10)
  { name: 'Goa Beaches', state: 'Goa', categoryId: 'beaches', durationDays: 4, bookingPrice: 14999, planningPrice: 1499, bestTime: 'Nov – Feb', featured: true },
  { name: 'Radhanagar Beach', state: 'Andaman & Nicobar Islands', categoryId: 'beaches', durationDays: 6, bookingPrice: 31999, planningPrice: 2499, bestTime: 'Oct – May', featured: true },
  { name: 'Lakshadweep Islands', state: 'Lakshadweep', categoryId: 'beaches', durationDays: 5, bookingPrice: 34999, planningPrice: 2699, bestTime: 'Oct – May' },
  { name: 'Varkala Beach', state: 'Kerala', categoryId: 'beaches', durationDays: 3, bookingPrice: 11499, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Kovalam Beach', state: 'Kerala', categoryId: 'beaches', durationDays: 3, bookingPrice: 11999, planningPrice: 1199, bestTime: 'Sep – Mar' },
  { name: 'Marina Beach – Chennai', state: 'Tamil Nadu', categoryId: 'beaches', durationDays: 2, bookingPrice: 6999, planningPrice: 899, bestTime: 'Nov – Feb' },
  { name: 'Gokarna Beach', state: 'Karnataka', categoryId: 'beaches', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Tarkarli Beach', state: 'Maharashtra', categoryId: 'beaches', durationDays: 3, bookingPrice: 7999, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Ganpatipule Beach', state: 'Maharashtra', categoryId: 'beaches', durationDays: 3, bookingPrice: 7499, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Puri Beach', state: 'Odisha', categoryId: 'beaches', durationDays: 3, bookingPrice: 8999, planningPrice: 999, bestTime: 'Oct – Mar' },

  // 5. Waterfalls & Nature (10)
  { name: 'Dudhsagar Falls', state: 'Goa', categoryId: 'waterfalls', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Jan', featured: true },
  { name: 'Jog Falls', state: 'Karnataka', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 6999, planningPrice: 899, bestTime: 'Jul – Dec' },
  { name: 'Nohkalikai Falls', state: 'Meghalaya', categoryId: 'waterfalls', durationDays: 4, bookingPrice: 15999, planningPrice: 1499, bestTime: 'Sep – May', featured: true },
  { name: 'Chitrakote Falls', state: 'Chhattisgarh', categoryId: 'waterfalls', durationDays: 3, bookingPrice: 9999, planningPrice: 1099, bestTime: 'Jul – Feb' },
  { name: 'Athirappilly Falls', state: 'Kerala', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 7499, planningPrice: 899, bestTime: 'Jun – Jan' },
  { name: 'Hogenakkal Falls', state: 'Tamil Nadu', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 6499, planningPrice: 849, bestTime: 'Jul – Feb' },
  { name: 'Bhimashankar', state: 'Maharashtra', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 4499, planningPrice: 749, bestTime: 'Jul – Feb' },
  { name: 'Thoseghar Waterfalls', state: 'Maharashtra', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 4299, planningPrice: 749, bestTime: 'Jul – Nov' },
  { name: 'Devkund Waterfall', state: 'Maharashtra', categoryId: 'waterfalls', durationDays: 1, bookingPrice: 2199, planningPrice: 599, bestTime: 'Jul – Jan' },
  { name: 'Kune Falls', state: 'Maharashtra', categoryId: 'waterfalls', durationDays: 2, bookingPrice: 4199, planningPrice: 699, bestTime: 'Jul – Nov' },

  // 6. Historical Places & Forts (15)
  { name: 'Taj Mahal – Agra', state: 'Uttar Pradesh', categoryId: 'historical', durationDays: 3, bookingPrice: 10999, planningPrice: 1199, bestTime: 'Oct – Mar', featured: true },
  { name: 'Red Fort – Delhi', state: 'Delhi', categoryId: 'historical', durationDays: 2, bookingPrice: 7499, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Hampi', state: 'Karnataka', categoryId: 'historical', durationDays: 4, bookingPrice: 12999, planningPrice: 1299, bestTime: 'Oct – Feb', featured: true },
  { name: 'Ajanta Caves', state: 'Maharashtra', categoryId: 'historical', durationDays: 3, bookingPrice: 8999, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Ellora Caves', state: 'Maharashtra', categoryId: 'historical', durationDays: 3, bookingPrice: 8999, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Raigad Fort', state: 'Maharashtra', categoryId: 'historical', durationDays: 2, bookingPrice: 4499, planningPrice: 799, bestTime: 'Oct – Mar' },
  { name: 'Shivneri Fort', state: 'Maharashtra', categoryId: 'historical', durationDays: 2, bookingPrice: 3999, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Pratapgad Fort', state: 'Maharashtra', categoryId: 'historical', durationDays: 2, bookingPrice: 4299, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Amer Fort', state: 'Rajasthan', categoryId: 'historical', durationDays: 3, bookingPrice: 11499, planningPrice: 1299, bestTime: 'Oct – Mar' },
  { name: 'Mehrangarh Fort', state: 'Rajasthan', categoryId: 'historical', durationDays: 3, bookingPrice: 11999, planningPrice: 1299, bestTime: 'Oct – Mar' },
  { name: 'Chittorgarh Fort', state: 'Rajasthan', categoryId: 'historical', durationDays: 3, bookingPrice: 10999, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Qutub Minar', state: 'Delhi', categoryId: 'historical', durationDays: 2, bookingPrice: 6999, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Khajuraho Temples', state: 'Madhya Pradesh', categoryId: 'historical', durationDays: 3, bookingPrice: 11499, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Konark Sun Temple', state: 'Odisha', categoryId: 'historical', durationDays: 3, bookingPrice: 9999, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Fatehpur Sikri', state: 'Uttar Pradesh', categoryId: 'historical', durationDays: 2, bookingPrice: 7499, planningPrice: 999, bestTime: 'Oct – Mar' },

  // 7. Adventure & Wildlife (10)
  { name: 'Jim Corbett National Park', state: 'Uttarakhand', categoryId: 'wildlife', durationDays: 3, bookingPrice: 13499, planningPrice: 1399, bestTime: 'Nov – Jun', featured: true },
  { name: 'Ranthambore National Park', state: 'Rajasthan', categoryId: 'wildlife', durationDays: 3, bookingPrice: 14999, planningPrice: 1499, bestTime: 'Oct – Jun', featured: true },
  { name: 'Kaziranga National Park', state: 'Assam', categoryId: 'wildlife', durationDays: 4, bookingPrice: 18499, planningPrice: 1699, bestTime: 'Nov – Apr' },
  { name: 'Gir National Park', state: 'Gujarat', categoryId: 'wildlife', durationDays: 3, bookingPrice: 13999, planningPrice: 1399, bestTime: 'Dec – Mar' },
  { name: 'Tadoba National Park', state: 'Maharashtra', categoryId: 'wildlife', durationDays: 3, bookingPrice: 12499, planningPrice: 1299, bestTime: 'Oct – Jun' },
  { name: 'Rishikesh River Rafting', state: 'Uttarakhand', categoryId: 'wildlife', durationDays: 3, bookingPrice: 7999, planningPrice: 999, bestTime: 'Sep – Jun' },
  { name: 'Bir Billing Paragliding', state: 'Himachal Pradesh', categoryId: 'wildlife', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Jun' },
  { name: 'Spiti Valley', state: 'Himachal Pradesh', categoryId: 'wildlife', durationDays: 7, bookingPrice: 24999, planningPrice: 2199, bestTime: 'May – Oct' },
  { name: 'Jaisalmer Desert Safari', state: 'Rajasthan', categoryId: 'wildlife', durationDays: 3, bookingPrice: 11999, planningPrice: 1299, bestTime: 'Oct – Mar' },
  { name: 'Rann of Kutch', state: 'Gujarat', categoryId: 'wildlife', durationDays: 4, bookingPrice: 15999, planningPrice: 1499, bestTime: 'Nov – Feb' },

  // 8. Romantic & Luxury Destinations (10)
  { name: 'Udaipur', state: 'Rajasthan', categoryId: 'luxury', durationDays: 4, bookingPrice: 26999, planningPrice: 2499, bestTime: 'Sep – Mar', featured: true },
  { name: 'Jaipur', state: 'Rajasthan', categoryId: 'luxury', durationDays: 4, bookingPrice: 22999, planningPrice: 2199, bestTime: 'Oct – Mar' },
  { name: 'Jaisalmer', state: 'Rajasthan', categoryId: 'luxury', durationDays: 4, bookingPrice: 23999, planningPrice: 2199, bestTime: 'Oct – Mar' },
  { name: 'Alleppey', state: 'Kerala', categoryId: 'luxury', durationDays: 3, bookingPrice: 21999, planningPrice: 1999, bestTime: 'Sep – Mar', featured: true },
  { name: 'Srinagar', state: 'Kashmir', categoryId: 'luxury', durationDays: 5, bookingPrice: 29999, planningPrice: 2599, bestTime: 'Apr – Oct' },
  { name: 'Andaman Islands', state: 'Andaman & Nicobar', categoryId: 'luxury', durationDays: 6, bookingPrice: 38999, planningPrice: 2999, bestTime: 'Oct – May' },
  { name: 'Goa', state: 'Goa', categoryId: 'luxury', durationDays: 4, bookingPrice: 24999, planningPrice: 2299, bestTime: 'Nov – Feb' },
  { name: 'Pondicherry', state: 'Puducherry', categoryId: 'luxury', durationDays: 3, bookingPrice: 16999, planningPrice: 1699, bestTime: 'Oct – Mar' },
  { name: 'Mount Abu', state: 'Rajasthan', categoryId: 'luxury', durationDays: 3, bookingPrice: 14999, planningPrice: 1499, bestTime: 'Nov – Jun' },
  { name: 'Kumarakom', state: 'Kerala', categoryId: 'luxury', durationDays: 3, bookingPrice: 23499, planningPrice: 2199, bestTime: 'Sep – Mar' },

  // 9. Best Spiritual & Cultural Destinations (10)
  { name: 'Varanasi', state: 'Uttar Pradesh', categoryId: 'spiritual', durationDays: 4, bookingPrice: 12499, planningPrice: 1299, bestTime: 'Oct – Mar', featured: true },
  { name: 'Rishikesh', state: 'Uttarakhand', categoryId: 'spiritual', durationDays: 4, bookingPrice: 10999, planningPrice: 1199, bestTime: 'Sep – Jun' },
  { name: 'Haridwar', state: 'Uttarakhand', categoryId: 'spiritual', durationDays: 3, bookingPrice: 8499, planningPrice: 999, bestTime: 'Oct – Apr' },
  { name: 'Bodh Gaya', state: 'Bihar', categoryId: 'spiritual', durationDays: 3, bookingPrice: 9999, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Amritsar', state: 'Punjab', categoryId: 'spiritual', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Pushkar', state: 'Rajasthan', categoryId: 'spiritual', durationDays: 3, bookingPrice: 8999, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Madurai', state: 'Tamil Nadu', categoryId: 'spiritual', durationDays: 3, bookingPrice: 10499, planningPrice: 1199, bestTime: 'Oct – Mar' },
  { name: 'Puri', state: 'Odisha', categoryId: 'spiritual', durationDays: 3, bookingPrice: 9499, planningPrice: 1099, bestTime: 'Oct – Mar' },
  { name: 'Nashik', state: 'Maharashtra', categoryId: 'spiritual', durationDays: 2, bookingPrice: 5499, planningPrice: 799, bestTime: 'Oct – Mar' },
  { name: 'Ujjain', state: 'Madhya Pradesh', categoryId: 'spiritual', durationDays: 3, bookingPrice: 8499, planningPrice: 999, bestTime: 'Oct – Mar' },

  // 10. Famous Maharashtra Travel Places (25)
  { name: 'Lonavala', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5999, planningPrice: 799, bestTime: 'Jun – Mar', featured: true },
  { name: 'Khandala', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5499, planningPrice: 749, bestTime: 'Jun – Mar' },
  { name: 'Mahabaleshwar', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 7999, planningPrice: 899, bestTime: 'Oct – Jun' },
  { name: 'Panchgani', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 6499, planningPrice: 799, bestTime: 'Sep – May' },
  { name: 'Matheran', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5999, planningPrice: 799, bestTime: 'Oct – May' },
  { name: 'Alibaug', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 6499, planningPrice: 799, bestTime: 'Oct – Mar' },
  { name: 'Kashid Beach', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5999, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Harihareshwar', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5499, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Ganpatipule', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 7499, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Tarkarli', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 7999, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Ratnagiri', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 7299, planningPrice: 849, bestTime: 'Oct – Mar' },
  { name: 'Sindhudurg Fort', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 6499, planningPrice: 799, bestTime: 'Oct – Mar' },
  { name: 'Raigad Fort', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4499, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Pratapgad Fort', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4299, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Shivneri Fort', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 3999, planningPrice: 699, bestTime: 'Oct – Mar' },
  { name: 'Ajanta Caves', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 8999, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Ellora Caves', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 3, bookingPrice: 8999, planningPrice: 999, bestTime: 'Oct – Mar' },
  { name: 'Lonar Lake', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5499, planningPrice: 749, bestTime: 'Oct – Mar' },
  { name: 'Bhandardara', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 5999, planningPrice: 799, bestTime: 'Jun – Feb' },
  { name: 'Malshej Ghat', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4999, planningPrice: 699, bestTime: 'Jul – Feb' },
  { name: 'Bhimashankar', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4499, planningPrice: 699, bestTime: 'Jul – Feb' },
  { name: 'Trimbakeshwar', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4799, planningPrice: 699, bestTime: 'Oct – Mar' },
  { name: 'Shirdi', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4999, planningPrice: 699, bestTime: 'Year-round' },
  { name: 'Pandharpur', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4299, planningPrice: 699, bestTime: 'Oct – Mar' },
  { name: 'Tuljapur', state: 'Maharashtra', categoryId: 'maharashtra', durationDays: 2, bookingPrice: 4299, planningPrice: 699, bestTime: 'Oct – Mar' },

  // 11. Other Unique Travel Experiences (10)
  { name: 'Living Root Bridges', state: 'Meghalaya', categoryId: 'unique', durationDays: 5, bookingPrice: 19999, planningPrice: 1799, bestTime: 'Oct – Apr', featured: true },
  { name: 'Ziro Valley', state: 'Arunachal Pradesh', categoryId: 'unique', durationDays: 5, bookingPrice: 21999, planningPrice: 1899, bestTime: 'Mar – Oct' },
  { name: 'Chand Baori', state: 'Rajasthan', categoryId: 'unique', durationDays: 2, bookingPrice: 7499, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Rann Utsav', state: 'Gujarat', categoryId: 'unique', durationDays: 4, bookingPrice: 18999, planningPrice: 1699, bestTime: 'Nov – Feb', featured: true },
  { name: 'Dal Lake Houseboats', state: 'Kashmir', categoryId: 'unique', durationDays: 4, bookingPrice: 22999, planningPrice: 1999, bestTime: 'Apr – Oct' },
  { name: 'Statue of Unity', state: 'Gujarat', categoryId: 'unique', durationDays: 2, bookingPrice: 6999, planningPrice: 899, bestTime: 'Oct – Mar' },
  { name: 'Valley of Sandhan', state: 'Maharashtra', categoryId: 'unique', durationDays: 2, bookingPrice: 3999, planningPrice: 799, bestTime: 'Nov – Feb' },
  { name: 'Tirthan Valley', state: 'Himachal Pradesh', categoryId: 'unique', durationDays: 4, bookingPrice: 12999, planningPrice: 1299, bestTime: 'Mar – Jun, Sep – Nov' },
  { name: 'Dzukou Valley', state: 'Nagaland', categoryId: 'unique', durationDays: 5, bookingPrice: 19499, planningPrice: 1799, bestTime: 'Jun – Sep, Nov – Feb' },
  { name: 'Majuli Island', state: 'Assam', categoryId: 'unique', durationDays: 4, bookingPrice: 15999, planningPrice: 1499, bestTime: 'Oct – Mar' },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function getPackageTypesForCategory(cat: CategoryId): PackageType[] {
  switch (cat) {
    case 'trekking':
      return ['Trekking', 'Adventure'];
    case 'temples':
      return ['Pilgrimage', 'Cultural'];
    case 'mountains':
      return ['Adventure', 'Luxury', 'Cultural'];
    case 'beaches':
      return ['Beach', 'Luxury'];
    case 'waterfalls':
      return ['Adventure', 'Cultural'];
    case 'historical':
      return ['Heritage', 'Cultural'];
    case 'wildlife':
      return ['Wildlife', 'Adventure'];
    case 'luxury':
      return ['Luxury', 'Cultural'];
    case 'spiritual':
      return ['Pilgrimage', 'Cultural'];
    case 'maharashtra':
      return ['Adventure', 'Heritage', 'Pilgrimage'];
    case 'unique':
      return ['Adventure', 'Cultural', 'Luxury'];
  }
}

function getTravellerTypesForCategory(cat: CategoryId): TravellerType[] {
  switch (cat) {
    case 'trekking':
      return ['Solo', 'Group', 'Couple'];
    case 'luxury':
      return ['Couple', 'Family'];
    case 'temples':
    case 'spiritual':
      return ['Family', 'Group', 'Solo'];
    default:
      return ['Family', 'Couple', 'Group', 'Solo'];
  }
}

function buildItinerary(name: string, state: string, cat: CategoryId, days: number): ItineraryDay[] {
  const templates: ItineraryDay[] = [];
  for (let d = 1; d <= days; d++) {
    if (d === 1) {
      templates.push({
        day: 1,
        title: `Arrival & Welcome to ${name}`,
        activities: `Arrive at the ${state} gateway, private transfer to your stay in ${name}, warm welcome refreshments, evening orientation walk and local market exploration.`,
        meals: 'Dinner included',
      });
    } else if (d === days) {
      templates.push({
        day: d,
        title: `Sunrise Viewpoint & Departure`,
        activities: `Early morning scenic breakfast, souvenir shopping, and comfortable return transfer with memories of ${name}.`,
        meals: 'Breakfast included',
      });
    } else if (cat === 'trekking') {
      templates.push({
        day: d,
        title: d === 2 ? `Basecamp Acclimatization & Trail Briefing` : `Summit Push & Ridge Traverse`,
        activities: `Guided trek through alpine trails and scenic viewpoints around ${name}, hot trail lunch, photography stops, and evening campfire at camp.`,
        meals: 'Breakfast, Lunch & Dinner',
      });
    } else if (cat === 'temples' || cat === 'spiritual') {
      templates.push({
        day: d,
        title: `Sacred Darshan & Evening Aarti`,
        activities: `Early morning VIP/assisted darshan at ${name}, guided heritage walk of nearby shrines, spiritual discourse, and evening lamp-lighting ceremony.`,
        meals: 'Breakfast & Sattvic Dinner',
      });
    } else {
      templates.push({
        day: d,
        title: `Curated Exploration of ${name}`,
        activities: `Full-day guided sightseeing covering iconic landmarks, hidden viewpoints, local cuisine tasting, and sunset experiences in ${name}.`,
        meals: 'Breakfast & Dinner',
      });
    }
  }
  return templates;
}

function buildHotels(name: string, cat: CategoryId): HotelOption[] {
  const isTrek = cat === 'trekking' || cat === 'wildlife';
  return [
    {
      id: 'comfort-3',
      name: `${name} Comfort Retreat`,
      tier: '3-Star Comfort',
      priceAddonPerNight: 0,
      amenities: ['Complimentary Breakfast', 'Wi-Fi', 'Hot Water', '24x7 Assistance'],
    },
    {
      id: 'boutique-4',
      name: `The Amber ${name} Boutique Stay`,
      tier: '4-Star Boutique',
      priceAddonPerNight: 1800,
      amenities: ['Scenic Balcony', 'Breakfast & Dinner', 'Guided Local Walk', 'Airport/Station Pickup'],
    },
    {
      id: 'luxury-5',
      name: isTrek ? `${name} Luxury Alpine Glamp` : `Royal ${name} Heritage Palace & Spa`,
      tier: isTrek ? 'Heritage / Camp' : '5-Star Luxury',
      priceAddonPerNight: 4200,
      amenities: ['Private Butler/Guide', 'All Meals Included', 'Spa / Bonfire Lounge', 'Chauffeured SUV'],
    },
  ];
}

function buildTransports(state: string): TransportOption[] {
  return [
    {
      id: 'volvo-coach',
      mode: 'AC Volvo / Luxury Coach',
      description: `Comfortable semi-sleeper AC coach transfers from major hubs in ${state}.`,
      pricePerPerson: 0,
    },
    {
      id: 'private-suv',
      mode: 'Private Innova / SUV',
      description: 'Dedicated chauffeur-driven AC SUV for flexible sightseeing & stops.',
      pricePerPerson: 2400,
    },
    {
      id: 'flight-cab',
      mode: 'Flight + Private Cab',
      description: 'Nearest airport flight assistance + private sedan/SUV pickup.',
      pricePerPerson: 6500,
    },
  ];
}

export const DESTINATIONS: Destination[] = RAW_DESTINATIONS.map((raw, index) => {
  const catMeta = CATEGORIES.find((c) => c.id === raw.categoryId)!;
  const id = `${slugify(raw.name)}-${raw.categoryId}`;
  const imgSet = DESTINATION_IMAGES[id];
  const images = CATEGORY_IMAGES[raw.categoryId];
  const cardImg = imgSet?.card || raw.image || images[index % images.length];
  const bannerImg = imgSet?.banner || images[(index + 1) % images.length];
  const galleryImgs =
    imgSet?.gallery && imgSet.gallery.length > 0
      ? imgSet.gallery
      : [cardImg, bannerImg, images[(index + 2) % images.length]];
  const days = raw.durationDays ?? 3;
  const bookingPrice = raw.bookingPrice ?? 8999;
  const planningPrice = raw.planningPrice ?? 999;

  return {
    id,
    name: raw.name,
    state: raw.state,
    categoryId: raw.categoryId,
    categoryName: catMeta.name,
    tagline:
      raw.tagline ||
      `Curated ${catMeta.shortName.toLowerCase()} expedition in ${raw.state} with private stays & local guides.`,
    description: `${raw.name} in ${raw.state} is one of India's most sought-after ${catMeta.shortName.toLowerCase()} destinations. Kunal's Travel crafts seamless journeys here with vetted accommodations, transparent sample pricing, local storytellers, and flexible custom planning for families, couples, groups, and solo explorers.`,
    image: cardImg,
    bannerImage: bannerImg,
    gallery: galleryImgs,
    rating: Number((4.6 + ((index % 4) * 0.1)).toFixed(1)),
    reviewCount: 42 + ((index * 17) % 240),
    durationDays: days,
    bestTime: raw.bestTime || 'Oct – Mar',
    bookingPrice,
    planningPrice,
    travellerTypes: getTravellerTypesForCategory(raw.categoryId),
    packageTypes: getPackageTypesForCategory(raw.categoryId),
    highlights: [
      `Guided exploration of ${raw.name}`,
      `Handpicked ${raw.state} stays & authentic regional cuisine`,
      `Flexible customization for Family, Couple, Group & Solo travellers`,
      `24/7 on-trip concierge support by Kunal's Travel`,
    ],
    itinerary: buildItinerary(raw.name, raw.state, raw.categoryId, days),
    hotelOptions: buildHotels(raw.name, raw.categoryId),
    transportOptions: buildTransports(raw.state),
    featured: Boolean(raw.featured),
    active: true,
  };
});

export const ALL_STATES: string[] = Array.from(
  new Set(DESTINATIONS.map((d) => d.state))
).sort();
