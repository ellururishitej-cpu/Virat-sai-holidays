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
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/-CF5eovaL24iN_NS5KFRm4L3Jne0HvhHobiUg27AZg0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kZXN0/aW5hdGlvbnN0b3Vy/cGFja2FnZXMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIy/LzA2L1RvcDEwLWJl/YXV0aWZ1bC1wbGFj/ZXMtdG8tdmlzaXQt/aW4tS2FzaG1pci0x/LmpwZw',
=======
    image: 'https://images.pexels.com/photos/375896/pexels-photo-375896.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Dal Lake Shikara', 'Gondola Ride', 'Mughal Gardens', 'Snow Activities']
  },
  {
    id: 'andaman',
    name: 'Andaman Tour',
    destination: 'Andaman',
    duration: '5N/6D',
    places: ['Port Blair', 'Havelock Island'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/1i4fFObFkqaUwEVyPx7t37UYQtx5uk_ab5y5oxt_jVw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTQx/MjQ5Mjc0L3Bob3Rv/L2FuZGFtYW4tYW5k/LW5pY29iYXItaXNs/YW5kLWxhbmRzY2Fw/ZS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9M0wxb09kSEIw/UkJQVFJ3QnNTMU5f/N1lqWlprX0lBWHFu/a2RyMEFvZm42RT0',
=======
    image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Scuba Diving', 'Beach Activities', 'Cellular Jail', 'Island Hopping']
  },
  {
    id: 'sikkim-manali',
    name: 'Sikkim & Manali Tour',
    destination: 'Sikkim/Manali',
    duration: '5N/6D',
    places: ['Gangtok', 'Manali', 'Rohtang Pass'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/92Rpis2hhNoEBDfh1jsTS_umGfCa_Ur32N26sNnshN8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTUx/MDQ1NjYyL3Bob3Rv/L3NpdHRpbmctaW4t/c29saXR1ZGUtYWdh/aW5zdC10aGUtbW91/bnRhaW4uanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWdKWU9m/aEQ5TVBSbmc2Yi1V/TXFDTXRkSkJjRlBp/eEpqVzNUNDRka19u/Wm89',
=======
    image: 'https://images.pexels.com/photos/2387871/pexels-photo-2387871.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Mountain Views', 'Adventure Sports', 'Monasteries', 'Hot Springs']
  },
  {
    id: 'gangtok-darjeeling',
    name: 'Gangtok & Darjeeling Tour',
    destination: 'Gangtok/Darjeeling',
    duration: '5N/6D',
    places: ['Gangtok', 'Darjeeling', 'Pelling'],
<<<<<<< HEAD
    image: 'https://www.naturetravelagency.com/uploads/1609768142Darjeeling%20Tour.jpg',
=======
    image: 'https://images.pexels.com/photos/2372725/pexels-photo-2372725.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Tiger Hill Sunrise', 'Tea Estates', 'Rumtek Monastery', 'Kanchenjunga Views']
  },
  {
    id: 'bhubaneswar-puri',
    name: 'Odisha Tour',
    destination: 'Bhubaneswar/Puri',
    duration: '4N/5D',
    places: ['Bhubaneswar', 'Puri', 'Konark'],
<<<<<<< HEAD
    image: 'https://as1.ftcdn.net/jpg/04/71/22/96/1000_F_471229696_gBayPOEBrWbvhTq0vig3mvo6t6UgIhuF.jpg',
=======
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Jagannath Temple', 'Sun Temple', 'Golden Beach', 'Ancient Caves']
  },
  {
    id: 'varanasi',
    name: 'Varanasi Pilgrimage Tour',
    destination: 'Varanasi',
    duration: '5N/6D',
    places: ['Kashi', 'Ayodhya', 'Gaya', 'Bodh Gaya'],
<<<<<<< HEAD
    image: 'https://hblimg.mmtcdn.com/content/hubble/img/desttvimg/mmt/destination/t_trp/m_varanasi_tv_destination_img_6_l_1017_1526.jpg?im=Resize=(750,399)',
=======
    image: 'https://images.pexels.com/photos/2539125/pexels-photo-2539125.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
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
<<<<<<< HEAD
    image: 'https://gujarattourism.com/content/gujrattourism/en/about-gujarat/_jcr_content/root/responsivegrid/pagebanner.coreimg.jpeg/1643369253714/about1.jpeg',
=======
    image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Statue of Unity', 'Temple Darshan', 'Gir Safari', 'Historic Sites']
  },
  {
    id: 'delhi-agra',
    name: 'Delhi & Agra Tour',
    destination: 'Delhi/Agra',
    duration: '3N/4D',
    places: ['Delhi', 'Agra', 'Fatehpur Sikri'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/pgachAnGdhaSsMYj5SDUOsBbTzKaH0zGx5RHE9fbujc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9scC1j/bXMtcHJvZHVjdGlv/bi5pbWdpeC5uZXQv/MjAyMy0xMC9TdG9j/a3N5dHhwZmRiNTY4/MjVVYWczMDBNZWRp/dW01NzIxNzEtUkZD/LmpwZz9hdXRvPWZv/cm1hdCxjb21wcmVz/cyZxPTcyJnc9MTQ0/MCZmaXQ9Y3JvcCZj/cm9wPWZhY2VzLGVk/Z2VzJmFyPTkxMjo1/NTA',
=======
    image: 'https://images.pexels.com/photos/5458340/pexels-photo-5458340.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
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
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/TrnIFTYqU6M8RKm29yQXTXynGMF8XHDyhQYGGFAd73A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTIx/NjU2MzQ2L3Bob3Rv/L2JlYWNoLWluLWdv/YS1pbmRpYS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9ZlB0/WmJqdWl0RjdlUEdm/SGlVNTFBUjZNWXBi/Y2xtcU5YQUVXVGNM/d1RtRT0',
=======
    image: 'https://images.pexels.com/photos/1000653/pexels-photo-1000653.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'domestic',
    highlights: ['Beach Hopping', 'Water Sports', 'Nightlife', 'Portuguese Heritage']
  },
  {
    id: 'shirdi',
    name: 'Shirdi Pilgrimage Tour',
    destination: 'Shirdi',
    duration: '3N/4D',
    places: ['Shirdi', 'Shani Shingnapur', 'Nasik'],
<<<<<<< HEAD
    image: 'http://saibabalives.org/assets/images/saibaba_unique.png',
=======
    image: 'https://images.pexels.com/photos/5458382/pexels-photo-5458382.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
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
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/WfNAe5ymnCgAKtARDERRCATt7_UOPncv0faLcQsG2to/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aGVj/b2xvdXJzb2Z0aGFp/bGFuZC5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjMvMDIv/YmVhdXRpZnVsLXZp/ZXdwb2ludC1rb2gt/bmFuZ3l1YW4taXNs/YW5kLXN1cmF0LXRo/YW5pLXRoYWlsYW5k/LTEuanBn',
=======
    image: 'https://images.pexels.com/photos/1371507/pexels-photo-1371507.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Island Tours', 'Temple Visits', 'Shopping', 'Night Markets']
  },
  {
    id: 'dubai',
    name: 'Dubai Tour',
    destination: 'Dubai',
    duration: '5N/6D',
    places: ['Dubai', 'Abu Dhabi', 'Desert Safari'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/NQY_WJsIVEXBVJeEQ0vqDmRhZt9ErSAeGw_Yv1dtwnk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMw/OTgwMDEzMi9waG90/by9kdWJhaS1za3ls/aW5lLXZpZXctZnJv/bS10aGUtbWFyYXNp/LW1hcmluYS1pbi1j/aXR5LWJ1c2luZXNz/LWJheS1kb3dudG93/bi1hcmVhLWluLXRo/ZS11YWUuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWozUTdX/TVdiaUtDLWhnNG9Y/UDhwMVdZSWNPb0ZX/MFdUWjA1ekVPSkdX/d0k9',
=======
    image: 'https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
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
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/T_5GU7iuRB5SCTWGZzh7Eay_jKHMB83HNjJHi8Rta4k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2NjE4NzQz/MDQ3NDktNTZkY2Q0/ZjMzZjhkP2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZhdXRvPWZvcm1h/dCZmaXQ9Y3JvcCZp/eGxpYj1yYi00LjEu/MCZpeGlkPU0zd3hN/akEzZkRCOE1IeHpa/V0Z5WTJoOE1UTjhm/R0poYkdrbE1qQnBj/MnhoYm1SOFpXNThN/SHg4TUh4OGZEQT0',
=======
    image: 'https://images.pexels.com/photos/2474626/pexels-photo-2474626.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Rice Terraces', 'Beaches', 'Temples', 'Spa & Wellness']
  },
  {
    id: 'turkey',
    name: 'Turkey Tour',
    destination: 'Turkey',
    duration: '6N/7D',
    places: ['Istanbul', 'Cappadocia', 'Antalya'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/uNeGlns0Dzu9JUmepHE82QgTv12DVKMgokNLOYBSlHQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi93b25k/ZXJmdWwtbW9zcXVl/cy1pc3RhbmJ1bC10/dXJrZXktY291bnRy/eS1zdHJvbmctbXVz/bGltLWhlcml0YWdl/LWhhcy1ldmVyeS1j/b3JuZXItaGVyZS1w/YXJ0aWN1bGFyLSVD/MyVBN2FtbGljYS1t/b3NxdWUtMTg2Mzc0/MTg0LmpwZw',
=======
    image: 'https://images.pexels.com/photos/1547249/pexels-photo-1547249.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Hot Air Balloon', 'Historic Sites', 'Bosphorus Cruise', 'Cave Hotels']
  },
  {
    id: 'nepal',
    name: 'Nepal Tour',
    destination: 'Nepal',
    duration: '6N/7D',
    places: ['Kathmandu', 'Pokhara', 'Chitwan'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/JED3vbHspaU_d6CxVoYnEzeswIdu-vVyPOjSuNkqw5E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vbWFoYWJh/aHUuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDI1LzAyL1Bh/c2h1cGF0aW5hdGgt/VGVtcGxlLU5lcGFs/LmpwZz9yZXNpemU9/NzQ1LDM3MSZzc2w9/MQ',
=======
    image: 'https://images.pexels.com/photos/1710462/pexels-photo-1710462.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Pashupatinath', 'Mountain Views', 'Jungle Safari', 'Lakes']
  },
  {
    id: 'maldives',
    name: 'Maldives Tour',
    destination: 'Maldives',
    duration: '3N/4D',
    places: ['Male', 'Water Villa', 'Beach Resort'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/F293EDE6QK7VKllBoT8nLwOSMk3ZGzifQPkO9g0ron8/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTYw/MDU2OTM5L3Bob3Rv/L21hbGRpdmVzLXN1/bnNldC1wYW5vcmFt/YS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9STAwdklpM0Q4/UVpVNUZpVFYzOV9C/LXVfRVRRNDJOMnZC/b1c5VmhCZUZVQT0',
=======
    image: 'https://images.pexels.com/photos/1483052/pexels-photo-1483052.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Water Villas', 'Snorkeling', 'Diving', 'Spa']
  },
  {
    id: 'malaysia',
    name: 'Malaysia Tour',
    destination: 'Malaysia',
    duration: '3N/4D',
    places: ['Kuala Lumpur', 'Genting Highlands'],
<<<<<<< HEAD
    image: 'https://as2.ftcdn.net/jpg/00/61/75/53/1000_F_61755388_cA3jlJE8QfHo2wTAtpgAlRIRQLQNABvc.jpg',
=======
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Petronas Towers', 'Theme Parks', 'Batu Caves', 'Shopping']
  },
  {
    id: 'sri-lanka',
    name: 'Sri Lanka & Ramayana Yatra',
    destination: 'Sri Lanka',
    duration: '6N/7D',
    places: ['Colombo', 'Kandy', 'Nuwareliya', 'Ramayana Sites'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/vyzbpJA-DL7YB5ByrXq2DbMSqtO4e7BaQ1reuCpGx4Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YW5k/ZXJvbi1pbWFnZXMu/Z3VtbGV0LmlvL2dh/bGxlcnkvbmV3LzIw/MjUvMDgvMDYvMTc1/NDQ3MTU3NzYwMS10/cmF2ZWwtdHJpcC10/by1zcmktbGFua2Eu/d2VicA',
=======
    image: 'https://images.pexels.com/photos/3780/svg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Ramayana Trail', 'Tea Gardens', 'Ancient Cities', 'Beaches']
  },
  {
    id: 'cambodia',
    name: 'Cambodia Tour',
    destination: 'Cambodia',
    duration: '4N/5D',
    places: ['Siem Reap', 'Angkor Wat', 'Phnom Penh'],
<<<<<<< HEAD
    image: 'https://imgs.search.brave.com/bjL1SJabpbcFjvEjYHdNNqxZjTfIK5ltLbdWyO_wo7I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2NjE5NjM4/NTAwOTAtY2Y1YjJm/NTU2YjRkP2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZhdXRvPWZvcm1h/dCZmaXQ9Y3JvcCZp/eGxpYj1yYi00LjEu/MCZpeGlkPU0zd3hN/akEzZkRCOE1IeHpa/V0Z5WTJoOE1YeDhZ/MkZ0WW05a2FXRnVm/R1Z1ZkRCOGZEQjhm/SHd3',
=======
    image: 'https://images.pexels.com/photos/938339/pexels-photo-938339.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
    type: 'international',
    highlights: ['Angkor Wat', 'Floating Villages', 'Royal Palace', 'Temples']
  },
  {
    id: 'vietnam',
    name: 'Vietnam Tour',
    destination: 'Vietnam',
    duration: '4N/5D',
    places: ['Hanoi', 'Ha Long Bay', 'Ho Chi Minh City'],
<<<<<<< HEAD
    image: 'https://wanderon-images.gumlet.io/gallery/new/2025/09/24/1758700766099-big-lady-buddha-statue-at-the-son-tra-peninsula-in-da-nang-vietnam.jpg?auto=compress%2Cformat&w=1024',
=======
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800',
>>>>>>> 4707671eaacd895754971fd416828028c74d78a3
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
