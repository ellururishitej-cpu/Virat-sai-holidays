export interface Package {
  id: string;
  name: string;
  destination: string;
  duration: string;
  places: string[];
  image: string;
  price?: string;
  highlights?: string[];
  type: 'domestic' | 'international';
}

export const domesticPackages: Package[] = [
  {
    id: 'kerala',
    name: 'Kerala Tour',
    destination: 'Kerala',
    duration: '4N/5D',
    places: ['Munnar', 'Alleppey', 'Thekkady'],
    image: 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Backwater Cruise', 'Tea Gardens', 'Wildlife Safari', 'Spice Plantations']
  },
  {
    id: 'srinagar',
    name: 'Kashmir Tour',
    destination: 'Srinagar',
    duration: '5N/6D',
    places: ['Sonamarg', 'Gulmarg', 'Pahalgam'],
    image: 'https://images.pexels.com/photos/375896/pexels-photo-375896.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Dal Lake Shikara', 'Gondola Ride', 'Mughal Gardens', 'Snow Activities']
  },
  {
    id: 'andaman',
    name: 'Andaman Tour',
    destination: 'Andaman',
    duration: '5N/6D',
    places: ['Port Blair', 'Havelock Island'],
    image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Scuba Diving', 'Beach Activities', 'Cellular Jail', 'Island Hopping']
  },
  {
    id: 'sikkim-manali',
    name: 'Sikkim & Manali Tour',
    destination: 'Sikkim/Manali',
    duration: '5N/6D',
    places: ['Gangtok', 'Manali', 'Rohtang Pass'],
    image: 'https://images.pexels.com/photos/2387871/pexels-photo-2387871.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Mountain Views', 'Adventure Sports', 'Monasteries', 'Hot Springs']
  },
  {
    id: 'gangtok-darjeeling',
    name: 'Gangtok & Darjeeling Tour',
    destination: 'Gangtok/Darjeeling',
    duration: '5N/6D',
    places: ['Gangtok', 'Darjeeling', 'Pelling'],
    image: 'https://images.pexels.com/photos/2372725/pexels-photo-2372725.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Tiger Hill Sunrise', 'Tea Estates', 'Rumtek Monastery', 'Kanchenjunga Views']
  },
  {
    id: 'bhubaneswar-puri',
    name: 'Odisha Tour',
    destination: 'Bhubaneswar/Puri',
    duration: '4N/5D',
    places: ['Bhubaneswar', 'Puri', 'Konark'],
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Jagannath Temple', 'Sun Temple', 'Golden Beach', 'Ancient Caves']
  },
  {
    id: 'varanasi',
    name: 'Varanasi Pilgrimage Tour',
    destination: 'Varanasi',
    duration: '5N/6D',
    places: ['Kashi', 'Ayodhya', 'Gaya', 'Bodh Gaya'],
    image: 'https://images.pexels.com/photos/2539125/pexels-photo-2539125.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Ganga Aarti', 'Temple Darshan', 'Sarnath', 'Boat Ride']
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram Tour',
    destination: 'Rameswaram',
    duration: '4N/5D',
    places: ['Rameswaram', 'Dhanushkodi', 'Kanyakumari'],
    image: 'https://images.pexels.com/photos/1450358/pexels-photo-1450358.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Ramanathaswamy Temple', 'Pamban Bridge', 'Beach', 'Sunrise Point']
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan Royal Tour',
    destination: 'Rajasthan',
    duration: '6N/7D',
    places: ['Jaipur', 'Jodhpur', 'Jaisalmer'],
    image: 'https://images.pexels.com/photos/3581364/pexels-photo-3581364.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Amber Fort', 'Desert Safari', 'Palace Stays', 'Cultural Shows']
  },
  {
    id: 'gujarat',
    name: 'Gujarat Tour',
    destination: 'Gujarat',
    duration: '6N/7D',
    places: ['Ahmedabad', 'Dwarka', 'Somnath', 'Bhavnagar', 'Statue of Unity'],
    image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Statue of Unity', 'Temple Darshan', 'Gir Safari', 'Historic Sites']
  },
  {
    id: 'delhi-agra',
    name: 'Delhi & Agra Tour',
    destination: 'Delhi/Agra',
    duration: '3N/4D',
    places: ['Delhi', 'Agra', 'Fatehpur Sikri'],
    image: 'https://images.pexels.com/photos/5458340/pexels-photo-5458340.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Taj Mahal', 'Red Fort', 'Qutub Minar', 'Agra Fort']
  },
  {
    id: 'assam',
    name: 'Northeast India Tour',
    destination: 'Assam',
    duration: '4N/5D',
    places: ['Meghalaya', 'Shillong', 'Guwahati'],
    image: 'https://images.pexels.com/photos/2161447/pexels-photo-2161447.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Living Root Bridges', 'Kaziranga Safari', 'Waterfalls', 'Caves']
  },
  {
    id: 'goa',
    name: 'Goa Beach Tour',
    destination: 'Goa',
    duration: '2N/4D',
    places: ['North Goa', 'South Goa'],
    image: 'https://images.pexels.com/photos/1000653/pexels-photo-1000653.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Beach Hopping', 'Water Sports', 'Nightlife', 'Portuguese Heritage']
  },
  {
    id: 'shirdi',
    name: 'Shirdi Pilgrimage Tour',
    destination: 'Shirdi',
    duration: '3N/4D',
    places: ['Shirdi', 'Shani Shingnapur', 'Nasik'],
    image: 'https://images.pexels.com/photos/5458382/pexels-photo-5458382.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'domestic',
    highlights: ['Sai Baba Temple', 'Dwarkamai', 'Chavadi', 'Temple Tour']
  }
];

export const internationalPackages: Package[] = [
  {
    id: 'thailand',
    name: 'Thailand Tour',
    destination: 'Thailand',
    duration: '4N/5D',
    places: ['Bangkok', 'Pattaya', 'Coral Island'],
    image: 'https://images.pexels.com/photos/1371507/pexels-photo-1371507.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Island Tours', 'Temple Visits', 'Shopping', 'Night Markets']
  },
  {
    id: 'dubai',
    name: 'Dubai Tour',
    destination: 'Dubai',
    duration: '5N/6D',
    places: ['Dubai', 'Abu Dhabi', 'Desert Safari'],
    image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Burj Khalifa', 'Desert Safari', 'Dubai Mall', 'Dhow Cruise']
  },
  {
    id: 'singapore',
    name: 'Singapore Tour',
    destination: 'Singapore',
    duration: '4N/5D',
    places: ['Sentosa', 'Marina Bay', 'Universal Studios'],
    image: 'https://images.pexels.com/photos/773965/pexels-photo-773965.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Gardens by the Bay', 'Universal Studios', 'Night Safari', 'Orchard Road']
  },
  {
    id: 'bali',
    name: 'Bali Tour',
    destination: 'Bali',
    duration: '4N/5D',
    places: ['Ubud', 'Kuta', 'Uluwatu'],
    image: 'https://images.pexels.com/photos/2474626/pexels-photo-2474626.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Rice Terraces', 'Beaches', 'Temples', 'Spa & Wellness']
  },
  {
    id: 'turkey',
    name: 'Turkey Tour',
    destination: 'Turkey',
    duration: '6N/7D',
    places: ['Istanbul', 'Cappadocia', 'Antalya'],
    image: 'https://images.pexels.com/photos/1547249/pexels-photo-1547249.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Hot Air Balloon', 'Historic Sites', 'Bosphorus Cruise', 'Cave Hotels']
  },
  {
    id: 'nepal',
    name: 'Nepal Tour',
    destination: 'Nepal',
    duration: '6N/7D',
    places: ['Kathmandu', 'Pokhara', 'Chitwan'],
    image: 'https://images.pexels.com/photos/1710462/pexels-photo-1710462.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Pashupatinath', 'Mountain Views', 'Jungle Safari', 'Lakes']
  },
  {
    id: 'maldives',
    name: 'Maldives Tour',
    destination: 'Maldives',
    duration: '3N/4D',
    places: ['Male', 'Water Villa', 'Beach Resort'],
    image: 'https://images.pexels.com/photos/1483052/pexels-photo-1483052.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Water Villas', 'Snorkeling', 'Diving', 'Spa']
  },
  {
    id: 'malaysia',
    name: 'Malaysia Tour',
    destination: 'Malaysia',
    duration: '3N/4D',
    places: ['Kuala Lumpur', 'Genting Highlands'],
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Petronas Towers', 'Theme Parks', 'Batu Caves', 'Shopping']
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka & Ramayana Yatra',
    destination: 'Sri Lanka',
    duration: '6N/7D',
    places: ['Colombo', 'Kandy', 'Nuwareliya', 'Ramayana Sites'],
    image: 'https://images.pexels.com/photos/3780/svg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Ramayana Trail', 'Tea Gardens', 'Ancient Cities', 'Beaches']
  },
  {
    id: 'cambodia',
    name: 'Cambodia Tour',
    destination: 'Cambodia',
    duration: '4N/5D',
    places: ['Siem Reap', 'Angkor Wat', 'Phnom Penh'],
    image: 'https://images.pexels.com/photos/938339/pexels-photo-938339.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Angkor Wat', 'Floating Villages', 'Royal Palace', 'Temples']
  },
  {
    id: 'vietnam',
    name: 'Vietnam Tour',
    destination: 'Vietnam',
    duration: '4N/5D',
    places: ['Hanoi', 'Ha Long Bay', 'Ho Chi Minh City'],
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Ha Long Bay Cruise', 'Street Food', 'Cu Chi Tunnels', 'Mekong Delta']
  },
  {
    id: 'europe',
    name: 'Europe Tour',
    destination: 'Europe',
    duration: '11N/12D',
    places: ['Paris', 'Switzerland', 'Italy', 'Amsterdam', 'Germany'],
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
    type: 'international',
    highlights: ['Eiffel Tower', 'Swiss Alps', 'Venice Canals', 'Colosseum']
  }
];

export const allPackages = [...domesticPackages, ...internationalPackages];
