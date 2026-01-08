export interface Listing {
  id: string;
  name: string;
  address: string;
  city: string;
  area: string;
  latitude: number;
  longitude: number;
  price: number;
  amenities: string[];
  genderPreference: 'male' | 'female' | 'any';
  availableRooms: number;
  totalRooms: number;
  images: string[];
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  description: string;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export const mockListings: Listing[] = [
  {
    id: '1',
    name: 'Sunrise PG for Men',
    address: '42, MG Road, Near Metro Station',
    city: 'Bangalore',
    area: 'Koramangala',
    latitude: 12.9352,
    longitude: 77.6245,
    price: 8500,
    amenities: ['Wi-Fi', 'AC', 'Food', 'Laundry', 'Parking', 'Power Backup'],
    genderPreference: 'male',
    availableRooms: 3,
    totalRooms: 12,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    ownerName: 'Rajesh Kumar',
    ownerPhone: '+91 98765 43210',
    ownerEmail: 'rajesh@example.com',
    description: 'Well-maintained PG with all modern amenities. Located just 5 minutes walk from the metro station. Homely food provided twice daily.',
    rating: 4.5,
    reviewCount: 28,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Green Valley Ladies Hostel',
    address: '15, HSR Layout, Sector 2',
    city: 'Bangalore',
    area: 'HSR Layout',
    latitude: 12.9116,
    longitude: 77.6389,
    price: 9500,
    amenities: ['Wi-Fi', 'AC', 'Food', 'Gym', 'Security', 'CCTV'],
    genderPreference: 'female',
    availableRooms: 5,
    totalRooms: 20,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    ],
    ownerName: 'Priya Sharma',
    ownerPhone: '+91 87654 32109',
    ownerEmail: 'priya@example.com',
    description: 'Safe and secure ladies hostel with 24/7 security. Premium amenities including gym and recreation room. Walking distance to major IT parks.',
    rating: 4.8,
    reviewCount: 45,
    createdAt: '2024-02-20'
  },
  {
    id: '3',
    name: 'Tech Hub PG',
    address: '88, Whitefield Main Road',
    city: 'Bangalore',
    area: 'Whitefield',
    latitude: 12.9698,
    longitude: 77.7500,
    price: 7500,
    amenities: ['Wi-Fi', 'Food', 'Laundry', 'TV Room'],
    genderPreference: 'any',
    availableRooms: 8,
    totalRooms: 25,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800'
    ],
    ownerName: 'Suresh Reddy',
    ownerPhone: '+91 76543 21098',
    ownerEmail: 'suresh@example.com',
    description: 'Budget-friendly PG perfect for working professionals. Located in the heart of IT corridor with easy access to all major companies.',
    rating: 4.2,
    reviewCount: 62,
    createdAt: '2024-03-10'
  },
  {
    id: '4',
    name: 'Royal Stay PG',
    address: '56, Indiranagar, 12th Main',
    city: 'Bangalore',
    area: 'Indiranagar',
    latitude: 12.9719,
    longitude: 77.6412,
    price: 12000,
    amenities: ['Wi-Fi', 'AC', 'Food', 'Gym', 'Parking', 'Swimming Pool', 'Power Backup'],
    genderPreference: 'any',
    availableRooms: 2,
    totalRooms: 15,
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
      'https://images.unsplash.com/photo-1595599512943-f6a4d4b10e26?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    ownerName: 'Anita Menon',
    ownerPhone: '+91 65432 10987',
    ownerEmail: 'anita@example.com',
    description: 'Premium PG accommodation with luxury amenities including swimming pool and fully equipped gym. Perfect for professionals seeking comfort.',
    rating: 4.9,
    reviewCount: 38,
    createdAt: '2024-01-25'
  },
  {
    id: '5',
    name: 'Student Paradise Hostel',
    address: '23, Electronic City Phase 1',
    city: 'Bangalore',
    area: 'Electronic City',
    latitude: 12.8456,
    longitude: 77.6603,
    price: 6500,
    amenities: ['Wi-Fi', 'Food', 'Study Room', 'Power Backup'],
    genderPreference: 'male',
    availableRooms: 10,
    totalRooms: 30,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800'
    ],
    ownerName: 'Mohan Das',
    ownerPhone: '+91 54321 09876',
    ownerEmail: 'mohan@example.com',
    description: 'Affordable hostel ideal for students and freshers. Dedicated study room with 24-hour power backup for uninterrupted work.',
    rating: 4.0,
    reviewCount: 89,
    createdAt: '2024-02-05'
  },
  {
    id: '6',
    name: 'Cozy Nest Girls PG',
    address: '78, BTM Layout, 2nd Stage',
    city: 'Bangalore',
    area: 'BTM Layout',
    latitude: 12.9165,
    longitude: 77.6101,
    price: 8000,
    amenities: ['Wi-Fi', 'AC', 'Food', 'Security', 'Washing Machine'],
    genderPreference: 'female',
    availableRooms: 4,
    totalRooms: 16,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800'
    ],
    ownerName: 'Lakshmi Devi',
    ownerPhone: '+91 43210 98765',
    ownerEmail: 'lakshmi@example.com',
    description: 'Homely environment for working women. Nutritious home-cooked meals and strict security measures for peace of mind.',
    rating: 4.6,
    reviewCount: 52,
    createdAt: '2024-03-01'
  }
];

export const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune'];

export const areas: Record<string, string[]> = {
  'Bangalore': ['Koramangala', 'HSR Layout', 'Whitefield', 'Indiranagar', 'Electronic City', 'BTM Layout', 'Marathahalli'],
  'Mumbai': ['Andheri', 'Bandra', 'Powai', 'Thane', 'Navi Mumbai'],
  'Delhi': ['Dwarka', 'Rohini', 'Noida', 'Gurgaon', 'South Delhi'],
  'Chennai': ['OMR', 'Velachery', 'Anna Nagar', 'T Nagar'],
  'Hyderabad': ['Gachibowli', 'Madhapur', 'Kondapur', 'Hitec City'],
  'Pune': ['Hinjewadi', 'Kharadi', 'Viman Nagar', 'Wakad']
};

export const amenitiesList = [
  'Wi-Fi',
  'AC',
  'Food',
  'Laundry',
  'Parking',
  'Gym',
  'Security',
  'CCTV',
  'Power Backup',
  'TV Room',
  'Study Room',
  'Swimming Pool',
  'Washing Machine'
];
