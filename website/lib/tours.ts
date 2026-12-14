export type TourCategory = 'food' | 'history' | 'combo'

export type PricingTier = {
  group: string
  price: number
  note?: string
}

export type TourStop = {
  number: number
  title: string
  description: string
  ingredients?: string
}

export type ItineraryStop = {
  number: number
  title: string
  description: string
  foods: string[]
}

export type TimeSlot = {
  label: string
  departureTimes: string[]
  stops: TourStop[]
}

export type AboutSection = {
  title: string
  body: string
}

export type Tour = {
  slug: string
  title: string
  shortTitle: string
  category: TourCategory
  tagline: string
  badge: string
  duration: string
  departureTimes: string[]
  heroImage: string
  galleryImages: string[]
  pricing: PricingTier[]
  groupDiscounts: string[]
  highlights: string[]
  stops: TourStop[]
  itinerary?: ItineraryStop[]
  timeSlots?: TimeSlot[]
  inclusions: string[]
  exclusions: string[]
  note?: string
  minGuests?: number
  itineraryIntro?: string
  aboutSections?: AboutSection[]
  /** Not bookable yet — shown on the site as "Coming Soon" (no price, no booking). */
  comingSoon?: boolean
}

export const tours: Tour[] = [
  {
    slug: 'food-tour-scooter',
    title: '10 Food Tour by Scooter (Morning / Afternoon / Evening)',
    shortTitle: '10 Food Tour by Scooter',
    category: 'food',
    badge: 'Best Seller',
    tagline: 'Taste Saigon\'s best street food from the back of a scooter',
    duration: '3.5 – 4 hours',
    departureTimes: ['08:00 AM', '01:00 PM', '05:30 PM', '06:00 PM'],
    heroImage: '/images/food-bike/IMG_2360.JPG',
    galleryImages: [
      '/images/food-tour/IMG_3442.JPG',
      '/images/food-bike/IMG_2362.JPG',
      '/images/food-bike/1I1N6ERE1_6MP654.jpg',
      '/images/food-bike/91AB5464-55D4-47D9-9B41-D3A2B8DE11AD.jpg',
      '/images/food-bike/IMG_2354.JPG',
      '/images/food-bike/att.Q2RUE0aZeB3tPUBtxePMdgjlh4gtMvgqZafPoALTmdg.jpg',
    ],
    pricing: [
      { group: '1–10 guests', price: 38 },
      { group: '11+ guests', price: 32, note: '15% group discount' },
      { group: 'Children (5–10 yrs)', price: 28, note: '75% of adult price' },
    ],
    groupDiscounts: ['15% discount for groups of 11+'],
    highlights: [
      'Experience a motorbike tour of Saigon with your own driver',
      'Local drinks and street food',
      'Explore local life and hidden alleys away from the crowds',
      'Savor up to 10 samples of real street food',
      'Make connections with friendly local guides who share fun, tastes, and stories',
    ],
    stops: [
      { number: 1, title: 'Grilled Banana with Sticky Rice', description: 'A classic street-side start — sweet, fragrant and unmistakably Saigon.', ingredients: 'Ripe banana, sticky rice, coconut milk, sesame seeds' },
      { number: 2, title: 'Fish or Pork Noodle Soup', description: 'A soul-warming bowl straight from a family recipe passed down for generations.', ingredients: 'Rice noodles, fresh herbs, bean sprouts, spring onion. Vegetarian option available.' },
      { number: 3, title: 'Bánh Xèo — Vietnamese Crispy Pancake', description: 'Sizzling hot, golden and impossible to eat quietly.', ingredients: 'Pork, shrimp, mung bean, bean sprouts, turmeric rice-flour crepe' },
      { number: 4, title: 'Deep-Fried or Fresh Spring Rolls', description: 'Two versions, one unforgettable combo — crispy or cool and fresh.', ingredients: 'Rice paper, pork, white onions, pepper — fried or fresh' },
      { number: 5, title: 'Vietnamese Pizza', description: 'Saigon\'s legendary street snack — a flavour explosion on a single cracker.', ingredients: 'Rice paper, egg, minced pork, sausage, dried shrimp, mayo, chilli, tamarind sauce' },
      { number: 6, title: 'Grilled Beef with Betel Leaves', description: 'Aromatic, smoky and wrapped in something you\'ve never tasted before.', ingredients: 'Ground beef, lemongrass, betel leaves, pickle, BBQ sauce' },
      { number: 7, title: 'Sweet Potato Balloons', description: 'Crispy, puffed and addictive — Saigon\'s favourite snack in one bite.', ingredients: 'Sweet potato, tapioca flour' },
      { number: 8, title: '🤫 Secret Food', description: 'You\'ll have to join the tour to find out. All we can say is — it\'s one of the most unexpected and delightful bites of the evening. Your guide will tell you everything when you\'re there.', ingredients: 'Something you will know on the tour 🤫' },
      { number: 9, title: 'Bánh Mì', description: 'The icon. Vietnam\'s greatest contribution to the sandwich world.', ingredients: 'French baguette, pork sausage, ham, pickle, cucumber, fresh herbs' },
      { number: 10, title: 'Dessert', description: 'A sweet finale the Saigon way.', ingredients: 'Caramel flan, Vietnamese sweet soup, or coconut jelly' },
    ],
    itinerary: [
      {
        number: 1,
        title: 'Sweet Awakening',
        description: 'We depart from your hotel and head to District 3 to enjoy the delightful flavors of grilled banana wrapped in sticky rice, served with rich and creamy coconut milk. This sweet treat is the perfect way to awaken your taste buds and begin your culinary journey.',
        foods: ['Grilled banana with sticky rice', 'Coconut milk'],
      },
      {
        number: 2,
        title: 'Soul of Vietnamese Cuisine',
        description: 'Next, we move to our second destination to try a beloved local specialty. Here, you\'ll experience the true soul of the dish through the way it is carefully prepared, reflecting authentic Vietnamese cooking techniques and traditions.',
        foods: ['Noodle soup (fish, pork, or vegetarian)', 'Fried rice flour cake (Bột Chiên)'],
      },
      {
        number: 3,
        title: 'Colors & Street Bites at Hồ Thị Kỷ',
        description: 'We head to Hồ Thị Kỷ Flower Market — one of the largest flower markets in Hồ Chí Minh City. Take a relaxing stroll to aid digestion while filling your camera with vibrant, colorful snapshots of this lively local spot. Then we eat.',
        foods: ['Grilled beef with betel leaves or lemongrass', 'Sweet potato balloons', 'Vietnamese pizza', 'Summer roll', 'Sugar cane juice or kumquat tea'],
      },
      {
        number: 4,
        title: 'Sizzling Saigon Flavors',
        description: 'There will be a lot of food on this tour, so we hope you still have room! Bánh Xèo is a savory Vietnamese crepe — bright yellow, crispy, filled with shrimp, pork, and vegetables, served with sweet chili and pickled sweet sauce for dipping. Grilled beef in caul fat wraps the beef in a thin layer that locks in juiciness and flavor — each bite is rich, slightly crispy on the outside, and irresistibly succulent inside.',
        foods: ['Bánh Xèo (Vietnamese crispy pancake)', 'Grilled beef in caul fat'],
      },
      {
        number: 5,
        title: 'Bánh Mì & Local Cheers',
        description: 'We enjoy Bánh mì — a beloved Vietnamese street food that is part of everyday life for locals thanks to its convenience and delicious flavor. This iconic sandwich perfectly captures the balance of taste and texture in Vietnamese cuisine. Then we raise a glass, learn how to cheer like a Vietnamese, and immerse ourselves in local life.',
        foods: ['Bánh mì (Vietnamese baguette)', 'Local beer'],
      },
      {
        number: 6,
        title: 'Sweet Farewell',
        description: 'To end the journey on a sweet note, we\'ll treat you to a classic Vietnamese dessert. It\'s the perfect way to unwind, savor the last flavors of Saigon, and reflect on your culinary adventure before we comfortably take you back to your hotel. We hope the flavors, stories, and moments shared will linger with you long after the journey ends — until we meet again in Saigon.',
        foods: ['Caramel flan', 'Chè (Vietnamese sweet soup)', 'Coconut jelly'],
      },
    ],
    inclusions: [
      'Raincoat & helmet',
      'English-speaking guide and driver',
      '10 food stops and drinks (sugar cane juice, kumquat tea, local beer or iced tea)',
      'Free hotel pickup and drop-off (Districts 1, 3 & 4)',
    ],
    exclusions: ['Personal expenses', 'Tips for guide & driver'],
    note: 'Menu adapts to dietary restrictions and allergies. Some stops may change due to opening hours. Morning tour menus vary slightly.',
    itineraryIntro: 'Travel through the heart of Ho Chi Minh City as we guide you across District 1, District 3, District 5, and District 10 — each neighbourhood revealing a different layer of Saigon\'s culture and identity. So, are you ready for the ride? Hop on, hold tight, and let Saigon tell you its stories.',
  },
  {
    slug: 'walking-food-tour',
    title: 'Evening Walking Food Tour by Car',
    shortTitle: 'Evening Walking Food Tour',
    category: 'food',
    badge: '',
    tagline: 'Arrive by Grab car, stroll on foot — 10 signature Saigon dishes across 5 stops in one unforgettable evening',
    duration: '3.5 – 4 hours',
    departureTimes: ['05:30 PM', '06:00 PM', '06:30 PM'],
    heroImage: '/images/food-tour/f4da75c6-584c-4d7c-b63b-67c6da5d92f1.jpg',
    galleryImages: [
      '/images/walking-food/IMG_2353.JPG',
      '/images/walking-food/IMG_2576.JPG',
      '/images/walking-food/6a19a8e841f454d5e697be1b27f859e8.jpeg',
      '/images/walking-food/7737a04a6be513af639115426e7a65a8.jpeg',
      '/images/food-tour/IMG_3432.JPG',
      '/images/food-tour/IMG_3449.JPG',
    ],
    pricing: [
      { group: '1 guest', price: 38, note: '+$8 solo supplement (~200,000 VND)' },
      { group: '2–10 guests', price: 38 },
      { group: '11+ guests', price: 27, note: '30% group discount' },
      { group: 'Children (5–10 yrs)', price: 28, note: '75% of adult price' },
    ],
    groupDiscounts: ['30% discount for groups of 11+'],
    highlights: [
      'All food, drinks, and taxi fares included',
      'Free pickup and drop-off right at your hotel',
      'Guided by young and energetic Saigonese foodies',
      'Explore Hồ Thị Kỷ Flower Market and hidden street-food spots',
      'Minimum 2 guests — we can\'t host solo travelers due to the hotel pickup service',
    ],
    itinerary: [
      {
        number: 1,
        title: 'Soul of Vietnamese Cuisine',
        description: 'We depart from your hotel by Grab car and head to District 3 to enjoy Noodle Soup. Here, you\'ll experience the true soul of the dish through the way it is carefully prepared, reflecting authentic Vietnamese cooking techniques and traditions.',
        foods: ['Fish noodle soup', 'Pork noodle soup', 'Vegetarian noodle soup'],
      },
      {
        number: 2,
        title: 'Colors & Street Bites at Hồ Thị Kỷ',
        description: 'Next, we head to Hồ Thị Kỷ Flower Market — one of the largest flower markets in Hồ Chí Minh City. Take a relaxing walk to aid digestion while filling your camera with vibrant and colorful snapshots of this lively local spot. Then we eat.',
        foods: ['Grilled beef with betel leaves & lemongrass', 'Sweet potato balloons', 'Rice paper cracker', 'Vietnamese pizza', 'Summer roll', 'Sugar cane juice or kumquat tea'],
      },
      {
        number: 3,
        title: 'Sizzling Saigon Flavors',
        description: 'There will be a lot of food on this tour, so we hope you still have some room! Bánh Xèo is a savory Vietnamese crepe — bright yellow and crispy, filled with shrimp, pork, and vegetables, served with sweet chili sauce and pickled sweet sauce for dipping.',
        foods: ['Bánh Xèo (Vietnamese crispy pancake)'],
      },
      {
        number: 4,
        title: 'Bánh Mì & Local Cheers',
        description: 'We enjoy Bánh mì — a beloved Vietnamese street food that is part of everyday life for locals thanks to its convenience and delicious flavor. This iconic sandwich perfectly captures the balance of taste and texture in Vietnamese cuisine. Then we get the local beer to immerse ourselves in the way of local life, and learn how to cheer like a Vietnamese.',
        foods: ['Bánh mì (Vietnamese baguette)', 'Local beer'],
      },
      {
        number: 5,
        title: 'Sweet Farewell',
        description: 'To end the journey on a sweet note, we\'ll treat you to a classic Vietnamese dessert. It\'s the perfect way to unwind, savor the last flavors of Saigon, and reflect on your culinary adventure before we comfortably take you back to your hotel. As the evening comes to a close, we hope the flavors, stories, and moments shared will linger with you long after the journey ends — until we meet again in Saigon.',
        foods: ['Caramel flan', 'Chè (Vietnamese sweet soup)', 'Coconut jelly'],
      },
    ],
    stops: [
      {
        number: 1,
        title: 'Fish, Pork, or Vegetarian Noodle Soup',
        description: 'A soul-warming bowl straight from a family recipe — fish, pork, or vegetarian, your choice.',
        ingredients: 'Rice noodles · fish or pork · bean sprouts · herbs · spring onions',
      },
      {
        number: 2,
        title: 'Bánh Xèo — Vietnamese Crispy Pancake',
        description: 'Sizzling, golden, and impossible to eat quietly.',
        ingredients: 'Pork · shrimp · bean sprouts · mung bean · coconut milk · rice flour · turmeric powder · fish sauce · pickle · vegetables',
      },
      {
        number: 3,
        title: 'Nem Nướng — Grilled Pork Sausage with Rice Noodle',
        description: 'Smoky, juicy grilled pork sausage wrapped in fresh rice noodle — a Saigon classic.',
        ingredients: 'Grilled pork sausage · rice noodle · fresh herbs · dipping sauce',
      },
      {
        number: 4,
        title: 'Deep-Fried Spring Roll or Summer Roll',
        description: 'Two versions of one beloved dish — crispy fried or light and fresh.',
        ingredients: 'Rice paper · white onions · pork · pepper',
      },
      {
        number: 5,
        title: 'Vietnamese Pizza',
        description: "Saigon's legendary street snack — a flavour explosion on a single cracker.",
        ingredients: 'Rice paper · egg · spring onions · minced pork · sausage · dried shrimps · fried onions · mayonnaise · chilli sauce · tamarind sauce',
      },
      {
        number: 6,
        title: 'Grilled Beef with Betel Leaves & Lemongrass',
        description: 'Aromatic, smoky, and wrapped in something you\'ve never tasted before.',
        ingredients: 'Ground beef · lemongrass · betel leaves · pickle · BBQ sauce',
      },
      {
        number: 7,
        title: 'Sweet Potato Balloons',
        description: 'Crispy, puffed, and addictive — Saigon\'s favourite snack in one bite.',
        ingredients: 'Sweet potato · tapioca flour · cheese powder',
      },
      {
        number: 8,
        title: 'Bánh Mì',
        description: 'The icon. Vietnam\'s greatest contribution to the sandwich world.',
        ingredients: 'Wheat flour baguette · pork sausage · ham · pickle · cucumber · cilantro',
      },
      {
        number: 9,
        title: 'Dessert',
        description: 'A sweet finale the Saigon way.',
        ingredients: 'Caramel flan · Vietnamese sweet soup (Chè) · or coconut jelly',
      },
    ],
    inclusions: [
      'Raincoat & helmet',
      'English-speaking guide and driver',
      'All food stops and drinks (sugar cane juice, kumquat tea, local beer or iced tea)',
      'Grab car fare included',
      'Free hotel pickup & drop-off (Districts 1, 3 & 4)',
    ],
    exclusions: ['Personal expenses', 'Tips for guide & driver'],
    note: 'Minimum 2 guests per booking. Menu adapts to dietary restrictions and allergies. Some stops may change due to opening hours.',
    minGuests: 2,
    itineraryIntro: 'Our team will be informed of your hotel pickup location, dietary restrictions, and any special requests. If your pickup address is not in Districts 1, 3, or 4, we\'ll reach out via WhatsApp to arrange a convenient meeting point. We\'ll arrive at our food spots by Grab car and walk through the streets where you can enjoy our signature dishes.',
  },
  {
    slug: 'history-culture',
    title: 'History & Culture by Scooter (Morning / Afternoon / Evening)',
    shortTitle: 'History & Culture by Scooter',
    category: 'history',
    badge: 'Best Seller',
    tagline: 'Hidden apartments, weapon bunkers, flower markets — Saigon\'s layers of history come alive',
    duration: '3.5 – 4 hours',
    departureTimes: ['08:00 AM', '08:30 AM', '09:00 AM', '12:30 PM', '01:00 PM', '05:00 PM', '05:30 PM'],
    heroImage: '/images/history-tour/IMG_2729.JPG',
    galleryImages: [
      '/images/history-tour/ae2575f69c69a9b431bc491bb01352bb.jpeg',
      '/images/history-tour/att.VN9p_4hFle1t9trpm8dMfUs90Mouz8YTUClOa7ZPARc.jpg',
      '/images/history-tour/IMG_3436.JPG',
      '/images/history-tour/IMG_3437.JPG',
      '/images/history-tour/4683734e617406f2f1987cc11c69a600.jpeg',
      '/images/history-tour/IMG_3431.JPG',
    ],
    pricing: [
      { group: '1–10 guests', price: 33 },
      { group: '11+ guests', price: 28, note: '15% group discount' },
      { group: 'Children (5–10 yrs)', price: 25, note: '75% of adult price' },
    ],
    groupDiscounts: ['15% discount for groups of 11+'],
    highlights: [
      'Discover hidden places with your local guide',
      'Explore all the sights of Saigon',
      'Understand deeply the real life of local people',
    ],
    stops: [
      { number: 1, title: 'Hidden Stories of Old Saigon', description: 'Built in 1968 during the Vietnam War by the Americans. Hear stories of everyday life inside, then plunge into the hectic energy of the wet market.' },
      { number: 2, title: 'Saigon\'s Coffee Heritage', description: 'Tucked away in a narrow alley, this café has been serving Vietnamese coffee the traditional way for nearly eight decades.' },
      { number: 3, title: 'Secrets Beneath the City', description: 'Beneath this house, the Saigon Commandos dug tunnels more than 50 years ago to hide weapons and plan the 1968 Tết Offensive.' },
      { number: 4, title: 'A Blooming Saigon', description: 'The largest wholesale flower market in Ho Chi Minh City — known as "Little Đà Lạt." Founded officially in 1970, it overflows with thousands of vibrant blooms.' },
      { number: 5, title: 'Spirit of Chinatown', description: 'Drive through Cholon and visit this 18th-century temple, a spiritual centre for the Chinese community of Saigon.' },
    ],
    timeSlots: [
      {
        label: 'Morning',
        departureTimes: ['08:00 AM', '08:30 AM', '09:00 AM'],
        stops: [
          {
            number: 1,
            title: 'Hidden Stories of Old Saigon',
            description: 'We visit the oldest apartment in District 3 — built during the Vietnam War in 1968 by the Americans. We talk about the lifestyle of local people who have called it home for decades. Then we pass through the bustling Bàn Cờ Wet Market nearby, where you\'ll experience the hectic and vibrant energy you\'ve never seen before. Our guide will let you try tropical fruits such as pineapple, banana, mango, or fresh coconut — depending on the season.',
          },
          {
            number: 2,
            title: 'Saigon\'s Coffee Heritage',
            description: 'Despite being almost 80 years old, this café is hidden away in a little alley. Come experience the traditional Vietnamese coffee-making process with us and have a great morning like a local. The smell, the ritual, the unhurried pace — it\'s a window into the soul of Saigon.',
          },
          {
            number: 3,
            title: 'Secrets Beneath the City',
            description: 'Beneath this ordinary house, more than 50 years ago, the Saigon Commandos dug tunnels to hide weapons, preparing for the daring attack on the Independence Palace during the Tết Offensive of 1968. A piece of history hiding in plain sight.',
          },
          {
            number: 4,
            title: 'A Blooming Saigon',
            description: 'From a small market for local residents, Hồ Thị Kỷ Market grew and developed, eventually becoming officially established in 1970. Today it\'s famous as the largest wholesale flower market in Ho Chi Minh City — often referred to as "Little Đà Lạt" for its myriad of vibrant, colorful blooms.',
          },
          {
            number: 5,
            title: 'Spirit of Chinatown',
            description: 'We drive through Chinatown and visit the Nghĩa An Assembly Hall (aka Quan Yu Temple) — a sacred center for the Chinese community in Saigon, playing an important role in the spiritual life of locals and possessing great cultural value. Incense spirals, intricate carvings, and a living tradition centuries in the making.',
          },
        ],
      },
      {
        label: 'Afternoon',
        departureTimes: ['12:30 PM', '01:00 PM'],
        stops: [
          {
            number: 1,
            title: 'A Blooming Saigon',
            description: 'Hồ Thị Kỷ Flower Market is famous as the largest wholesale flower market in Ho Chi Minh City — often referred to as "Little Đà Lạt" for its myriad of vibrant flowers. We make our way to the street food stalls to taste banana crackers. This place is famous as a "food street that never sleeps," with over 100 stalls bustling from 3:00 PM to 11:00 PM.',
          },
          {
            number: 2,
            title: 'Saigon\'s Coffee Heritage',
            description: 'Despite being almost 80 years old, this café is hidden away in a little alley. Come experience the traditional Vietnamese coffee-making process with us and have a great afternoon like a local. Time slows down here — just you, the coffee, and Saigon humming outside.',
          },
          {
            number: 3,
            title: 'Secrets Beneath the City',
            description: 'Beneath this ordinary house, more than 50 years ago, the Saigon Commandos dug tunnels to hide weapons, preparing for the daring attack on the Independence Palace during the Tết Offensive of 1968. A piece of history hiding in plain sight.',
          },
          {
            number: 4,
            title: 'Saigon\'s French Colonial Landmark',
            description: 'Step into one of the city\'s most iconic colonial-era buildings, famous for its elegant French architecture and vibrant local atmosphere. This stop is also a perfect opportunity to capture beautiful photos right in the heart of the city before we continue to our final destination.',
          },
          {
            number: 5,
            title: 'A Peaceful Escape — Jade Emperor Pagoda',
            description: 'End the journey with a visit to one of Saigon\'s most spiritual and atmospheric temples, known for its intricate architecture, peaceful ambiance, and rich cultural heritage. A meaningful and meditative way to conclude the tour.',
          },
        ],
      },
      {
        label: 'Evening',
        departureTimes: ['05:00 PM', '05:30 PM'],
        stops: [
          {
            number: 1,
            title: 'Hidden Stories of Old Saigon',
            description: 'We visit the oldest apartment in District 3 — built during the Vietnam War in 1968 by the Americans. As the city winds down into the golden hour, we talk about the lifestyle of the local people who have lived here through decades of history.',
          },
          {
            number: 2,
            title: 'A Local Sweet Treat Experience',
            description: 'We sit on tiny little chairs like real locals, sharing culture and stories with our guide. Enjoy a snack or a fresh smoothie, slow down, and let Saigon\'s evening rhythm wash over you.',
          },
          {
            number: 3,
            title: 'The Thích Quảng Đức Monument',
            description: 'This monument was built to commemorate the courageous actions of Thích Quảng Đức, a Buddhist monk who self-immolated to protest the repressive regime of President Ngô Đình Diệm. A defining and deeply moving moment of modern Vietnamese history.',
          },
          {
            number: 4,
            title: 'Hồ Thị Kỷ Flower Market & Food Street',
            description: 'Hồ Thị Kỷ Flower Market glows at night — famous as the largest wholesale flower market in the city, referred to as "Little Đà Lạt." We make our way to the street food stalls to taste the banana cracker. Over 100 stalls, bustling with activity from 3:00 PM to 11:00 PM.',
          },
          {
            number: 5,
            title: 'Saigon from the Scooter',
            description: 'Before we take you back to your hotel, we take a final ride down the liveliest street in Saigon — where the city\'s pulse never fades. Hold on, take it all in, and let the city say goodnight.',
          },
        ],
      },
    ],
    inclusions: [
      'Raincoat & helmet',
      'English-speaking guide and driver',
      '1 meal and drink included (breakfast / lunch / dinner depending on your time slot)',
      'Free hotel pickup and drop-off (Districts 1, 3 & 4)',
    ],
    exclusions: ['Personal expenses', 'Tips for guide & driver'],
    note: 'Stops are flexible and may change depending on your booking time and local conditions.',
    itineraryIntro: 'Our team will be informed of your hotel pickup location. If your pickup address is not in Districts 1, 3, or 4, we\'ll reach out via WhatsApp to arrange a convenient meeting point. Put your helmet on — we\'re heading into Saigon\'s culture and history.',
  },
  {
    slug: 'taste-sightseeing',
    title: '7 Food Tour & Sightseeing by Scooter (Morning / Afternoon / Evening)',
    shortTitle: '7 Food Tour & Sightseeing by Scooter',
    category: 'combo',
    badge: '',
    tagline: 'Seven iconic bites, one scooter ride — food, sights and stories all in one tour',
    duration: '3.5 – 4 hours',
    departureTimes: ['08:00 AM', '01:00 PM', '05:30 PM', '06:00 PM'],
    heroImage: '/images/food-tour/IMG_3440.JPG',
    galleryImages: [
      '/images/sightseeing/IMG_2136.JPG',
      '/images/sightseeing/IMG_2359.JPG',
      '/images/sightseeing/IMG_2577.JPG',
      '/images/sightseeing/e4fb2704-b390-4437-9a6a-a5de50823241.jpeg',
      '/images/food-tour/IMG_3441.JPG',
      '/images/food-tour/IMG_3502.JPG',
    ],
    pricing: [
      { group: '1–10 guests', price: 34 },
      { group: '11+ guests', price: 29, note: '15% group discount' },
      { group: 'Children (5–10 yrs)', price: 25, note: '75% of adult price' },
    ],
    groupDiscounts: ['15% discount for groups of 11+'],
    highlights: [
      'Experience a motorbike tour of Saigon with your own driver',
      'Local drinks and street food',
      'Explore local life and hidden alleys away from the crowds',
      'Savor 7 samples of real street food plus a scooter city ride',
      'Make connections with friendly local guides who share fun, tastes, and stories',
    ],
    itinerary: [
      {
        number: 1,
        title: 'Sweet Awakening',
        description: 'We depart from your hotel and head to District 3 to enjoy the delightful flavors of grilled banana wrapped in sticky rice, served with rich and creamy coconut milk. This sweet treat is the perfect way to awaken your taste buds and begin your culinary journey.',
        foods: ['Grilled banana with sticky rice', 'Coconut milk'],
      },
      {
        number: 2,
        title: 'Soul of Vietnamese Cuisine & A Glimpse of Local Life',
        description: 'We move to our second destination to try a local specialty — noodle soup or fried rice flour cake. Here, you\'ll experience the true soul of the dish through the way it is carefully prepared, reflecting authentic Vietnamese cooking techniques and traditions. Then we visit the old apartment built during the Vietnam War in 1968 by the Americans — a living piece of history still full of local life.',
        foods: ['Noodle soup (fish, pork, or vegetarian)', 'Fried rice flour cake (Bột Chiên)'],
      },
      {
        number: 3,
        title: 'Colors & Street Bites at Hồ Thị Kỷ',
        description: 'We head to Hồ Thị Kỷ Flower Market — one of the largest flower markets in Hồ Chí Minh City. Take a relaxing walk to aid digestion while filling your camera with vibrant and colorful snapshots of this lively local spot. Then we eat.',
        foods: ['Grilled beef with betel leaves or lemongrass', 'Sweet potato balloons', 'Vietnamese pizza', 'Sugar cane juice or kumquat tea'],
      },
      {
        number: 4,
        title: 'Bánh Mì & Local Cheers',
        description: 'We enjoy Bánh mì — a beloved Vietnamese street food that is part of everyday life for locals thanks to its convenience and delicious flavor. This iconic sandwich perfectly captures the balance of taste and texture in Vietnamese cuisine. Then we get the local beer to immerse ourselves in the way of local life, and learn how to cheer like a Vietnamese: "Một, hai, ba, dzô!"',
        foods: ['Bánh mì (Vietnamese baguette)', 'Local beer'],
      },
      {
        number: 5,
        title: 'Sweet Farewell & Saigon by Scooter',
        description: 'To end the journey on a sweet note, we\'ll treat you to a classic Vietnamese dessert — either silky Caramel flan or a refreshing bowl of Chè. Then, before we take you back to your hotel, brace yourself for a ride down the liveliest street in Saigon, where the city\'s pulse never fades.',
        foods: ['Caramel flan', 'Chè (Vietnamese sweet soup)', 'Coconut jelly'],
      },
    ],
    stops: [
      { number: 1, title: 'Grilled Banana with Sticky Rice', description: 'A sweet and fragrant start — the classic street-side awakening.', ingredients: 'Ripe banana, coconut milk, sesame seeds' },
      { number: 2, title: 'Fish, Pork, or Vegetarian Noodle Soup', description: 'A soul-warming bowl from a local kitchen.', ingredients: 'Rice noodles, fish or pork, bean sprouts, herbs, spring onions' },
      { number: 3, title: 'Vietnamese Pizza', description: "Saigon's legendary street snack — a flavour explosion on a single cracker.", ingredients: 'Rice paper, egg, spring onions, minced pork, sausage, dried shrimps, fried onions, mayonnaise, chilli sauce, tamarind sauce' },
      { number: 4, title: 'Grilled Beef with Betel Leaves or Lemongrass', description: 'Aromatic and smoky — ground beef wrapped in something you\'ve never tasted before.', ingredients: 'Ground beef, lemongrass, betel leaves, pickle, BBQ sauce' },
      { number: 5, title: 'Sweet Potato Balloons', description: 'Crispy, puffed, and addictive.', ingredients: 'Sweet potato, tapioca flour, cheese powder' },
      { number: 6, title: 'Bánh Mì', description: "Vietnam's greatest contribution to the sandwich world.", ingredients: 'Wheat flour baguette, pork sausage, ham, pickle, cucumber, cilantro' },
      { number: 7, title: 'Dessert', description: 'A sweet finale the Saigon way.', ingredients: 'Caramel flan, Vietnamese sweet soup (Chè), or coconut jelly' },
      { number: 8, title: 'Saigon from the Scooter', description: 'Brace yourself for a ride down the liveliest street in Saigon, where the city\'s pulse never fades.' },
    ],
    inclusions: [
      'Raincoat & helmet',
      'English-speaking guide and driver',
      '7 food stops and drinks (sugar cane juice, kumquat tea, local beer or iced tea)',
      'Motorbike accident insurance up to $5,000 per case',
      'Free hotel pickup and drop-off (Districts 1, 3 & 4)',
    ],
    exclusions: ['Personal expenses', 'Tips for guide & driver'],
    note: 'Menu is flexible depending on food restrictions, allergies, or store opening hours. Stops #3, #4, #5 may change for morning tours.',
    itineraryIntro: 'Our team will be informed of your hotel pickup location. If your pickup address is not in Districts 1, 3, or 4, we\'ll reach out via WhatsApp to arrange a convenient meeting point. Put your helmet on — we\'re visiting 4–5 locations to sample local food vendors and catch beautiful views from the scooter.',
  },
  {
    slug: 'premium-seafood-rooftop',
    title: 'Premium 10 Tastes by Scooter (Evening)',
    shortTitle: 'Premium 10 Tastes by Scooter',
    category: 'food',
    badge: 'Premium',
    comingSoon: true,
    tagline: 'Premium Food Journey After Dark — beyond the tourist streets lies the real Saigon',
    duration: '4 – 5 hours',
    departureTimes: ['05:00 PM', '05:30 PM', '06:00 PM'],
    heroImage: '/images/premium/c67b2da785151e53840093ec0c9ca178.jpeg',
    galleryImages: [
      '/images/premium/att.zyWtz39HVb0vA5iJwf-8LwLgT8af-cl0iC8DmKewkEI.jpg',
      '/images/premium/att.IxKzEfKcNQDYDBDqzYhxMw_OfvR8vNhrYuoDyiMvMOs.jpg',
      '/images/premium/IMG_2575.JPG',
      '/images/premium/IMG_2574.JPG',
      '/images/premium/IMG_2579.JPG',
      '/images/premium/IMG_2581.JPG',
    ],
    pricing: [
      { group: '1–10 guests', price: 59 },
      { group: '11+ guests', price: 50, note: 'Group rate' },
      { group: 'Children (5–10 yrs)', price: 44 },
    ],
    groupDiscounts: ['Special group rate for 11+ guests'],
    highlights: [
      'Experience a motorbike tour of Saigon with your own driver',
      'Local drinks and street food',
      'Explore local life and hidden alleys away from the crowds',
      'Savor up to 10 samples of real street food',
      'Make connections with friendly local guides who share fun, tastes, and stories',
    ],
    itinerary: [
      {
        number: 1,
        title: 'The Hidden Local Classic',
        description: 'A hidden late-night staple known among Saigon locals for its rich flavors, slow cooking, and the kind of comforting street-side experience visitors rarely find on their own.',
        foods: ['A rich slow-cooked local stew', 'Crusty bread'],
      },
      {
        number: 2,
        title: 'The Sizzling Street Corner',
        description: 'Bright yellow, crispy and impossible to eat quietly — filled with shrimp, pork and vegetables, served with herbs and sweet chili dipping sauce.',
        foods: ['Bánh Xèo (Vietnamese sizzling crepe)', 'Sweet chili dipping sauce', 'Pickled vegetables'],
      },
      {
        number: 3,
        title: 'Smoke & Chinatown by Nights',
        description: 'Late-night grills, cold drinks, tiny plastic chairs, and the kind of atmosphere that makes Saigon nights unforgettable.\nSaigon\'s Chinatown comes alive at night. Enjoy grilled dishes and cold beer the way locals do — lively, casual, and full of energy.',
        foods: ['Vietnamese BBQ grilled meats', 'Cold local beer'],
      },
      {
        number: 4,
        title: 'Saigon\'s Seafood Street & Sweet Farewell',
        description: 'On the way to the lively seafood street in District 4, sit back and enjoy a ride through the vibrant streets of Saigon from the back of a motorbike — just like a local. Upon arrival, locals gather for fresh, flavorful bites and a vibrant evening atmosphere. You\'ll sample stir-fried noodles with snails, grilled scallops with cheese, and steamed clams with lemongrass — each bursting with bold, savory flavors. We raise a glass and learn to cheer: "Một, hai, ba, dzô!" It\'s the perfect ending to a memorable evening before we comfortably take you back to your hotel.',
        foods: ['Stir-fried noodles with snails', 'Grilled scallops with cheese', 'Steamed clams with lemongrass', 'Local beer'],
      },
    ],
    stops: [
      { number: 1, title: 'Michelin Beef Stew', description: 'A rich, slow-simmered beef stew recognized by the Michelin Guide — with a crusty baguette for dipping.', ingredients: 'Tender beef, aromatic broth, five-spice, lemongrass, crispy French baguette' },
      { number: 2, title: 'Vietnamese Sizzling Crepe', description: 'Bright yellow, crispy and impossible to eat quietly — filled with shrimp, pork and vegetables, served with herbs and sweet chili dipping sauce.', ingredients: 'Rice flour, turmeric, shrimp, pork, bean sprouts, sweet chili sauce, pickled vegetables, shrimp spring roll' },
      { number: 3, title: 'Vietnamese BBQ — Chinatown After Dark', description: 'Saigon\'s Chinatown comes alive at night. Enjoy grilled dishes and cold beer the way locals do — lively, casual, and full of energy.', ingredients: 'Grilled pork, beef, and chicken over charcoal' },
      { number: 4, title: 'Local Beer — "Một, hai, ba, dzô!"', description: 'Learn how to cheer like a Vietnamese and immerse yourself in the spirit of local nightlife — in Chinatown and at the seafood street.', ingredients: 'Cold draft beer or bottle beer' },
      { number: 5, title: 'Seasonal Tropical Fruits', description: 'Enjoyed together as a Vietnamese-style dessert and shared social moment.', ingredients: 'Depending on season: mango, rambutan, mangosteen, dragon fruit, longan' },
      { number: 6, title: 'Stir-Fried Noodles with Snails', description: 'A bold, umami-rich seafood street classic.', ingredients: 'Noodles, freshwater snails, lemongrass, chilli, garlic, fish sauce' },
      { number: 7, title: 'Grilled Scallops with Cheese', description: 'Juicy scallops straight off the grill, topped with melted cheese and spring onions.', ingredients: 'Fresh scallops, cheese, spring onions, garlic butter' },
      { number: 8, title: 'Steamed Clams with Lemongrass', description: 'Fresh clams steamed in a fragrant lemongrass broth — bright, clean and irresistible.', ingredients: 'Clams, lemongrass, chilli, fresh herbs' },
    ],
    inclusions: [
      'Raincoat & helmet',
      'English-speaking guide and driver',
      'All food and drink — up to 10 tastes and unlimited drinks',
      'Free hotel pickup and drop-off (Districts 1, 3 & 4)',
    ],
    exclusions: ['Personal expenses', 'Tips for guide & driver'],
    note: 'Menu is flexible depending on food restrictions, allergies, or the opening hours of the stores. Some spots may change due to shop or restaurant opening times.',
    itineraryIntro: 'Our team will be informed of your hotel pickup location. If your pickup address is not in Districts 1, 3, or 4, we\'ll reach out via WhatsApp to arrange a convenient meeting point. Put your helmet on — we\'re visiting 4 to 5 locations to sample some of the most authentic food vendors in Saigon after dark.',
    aboutSections: [
      {
        title: 'What Makes Us Different?',
        body: 'Saigon Stories is more than just a food tour — it is a journey through the hidden side of Saigon after dark. While many tours follow crowded tourist routes, we take a different approach. We bring you to the places many visitors never see and where locals truly gather when the city comes alive at night. Comparing our premium experience to ordinary food tours would be like comparing apples to oranges.',
      },
      {
        title: 'When Is the Best Time for This Experience?',
        body: 'The perfect time to experience this tour is after sunset, when the weather becomes cooler and Saigon truly comes alive — a completely different city. After a long 9-to-5 workday, locals begin filling the sidewalks, street-side eateries, hidden alleys, and late-night food spots to relax, eat, drink, and spend time together. This is when Saigon feels most alive — energetic, authentic, and full of stories waiting to be discovered.',
      },
      {
        title: 'Where Food Meets Local Culture',
        body: 'Through carefully selected local food experiences, hidden late-night spots, and meaningful cultural moments, you will experience the city beyond the guidebooks. Every stop is thoughtfully chosen to create a balanced journey through Vietnamese flavors — from comforting local classics to smoky street-side grills, seafood specialties, fresh tropical fruits, and authentic dishes loved by generations of locals. You\'ll also visit selected spots recognized by Michelin Guide recommendations, alongside hidden neighborhood favorites that most food tours and travel companies often overlook.',
      },
      {
        title: 'Designed for Meaningful Experiences',
        body: 'This is not a rushed checklist of tourist dishes, and we do not believe in gimmicks or extreme food experiences. No raw meats, no unusual ingredients meant to shock tourists — just real Vietnamese food shared the way locals genuinely enjoy it every night. At Saigon Stories, we believe a memorable experience is not only about what you eat, but also about the people you share it with. Whether you are traveling solo, with friends, as a couple, or with family, you will always be welcomed with genuine care and hospitality. To us, you are not simply a customer joining a tour — you are part of the story.',
      },
      {
        title: 'Our Maxim',
        body: 'We share honestly. We eat authentically. We create real experiences and real connections.',
      },
    ],
  },
]

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug)
}

export function getToursByCategory(category: TourCategory): Tour[] {
  return tours.filter((t) => t.category === category)
}

/**
 * Tours guests can book right now (everything that is not flagged comingSoon).
 */
export const bookableTours: Tour[] = tours.filter((t) => !t.comingSoon)

/** Emoji shown next to each tour in the booking form. */
export const tourIcons: Record<string, string> = {
  'food-tour-scooter': '🛵',
  'walking-food-tour': '🚶',
  'history-culture': '🏛️',
  'taste-sightseeing': '🌃',
  'premium-seafood-rooftop': '⭐',
}

/** 'Morning / Afternoon / Evening' derived from a tour's departure times. */
function timeOfDay(times: string[]): string {
  const hours = times.map((t) => {
    const [clock, meridiem] = t.split(' ')
    const h = parseInt(clock.split(':')[0], 10) % 12
    return meridiem === 'PM' ? h + 12 : h
  })
  const parts: string[] = []
  if (hours.some((h) => h < 12)) parts.push('Morning')
  if (hours.some((h) => h >= 12 && h < 17)) parts.push('Afternoon')
  if (hours.some((h) => h >= 17)) parts.push('Evening')
  return parts.join(' / ')
}

export type TourLink = { href: string; label: string }

/** Tour names + links for the navbar and footer — every tour, in site order. */
export const tourLinks: TourLink[] = tours.map((t) => ({
  href: `/tours/${t.slug}`,
  label: t.comingSoon ? `${t.shortTitle} — Coming Soon` : t.shortTitle,
}))

/** Same list, bookable tours only (footer quick links). */
export const bookableTourLinks: TourLink[] = bookableTours.map((t) => ({
  href: `/tours/${t.slug}`,
  label: t.shortTitle,
}))

export type TourBookingOption = { slug: string; name: string; icon: string; time: string }

/** The tour cards in the booking form — names must match the rest of the site. */
export const tourBookingOptions: TourBookingOption[] = bookableTours.map((t) => ({
  slug: t.slug,
  name: t.shortTitle,
  icon: tourIcons[t.slug] ?? '🛵',
  time: [
    t.duration.replace(/\s*–\s*/, '–').replace(' hours', ' hrs'),
    timeOfDay(t.departureTimes),
    t.minGuests ? `Min ${t.minGuests} guests` : '',
  ]
    .filter(Boolean)
    .join(' · '),
}))

export type TourPriceRow = {
  slug: string
  name: string
  adult: string
  group: string
  discount: string
  child: string
}

/** Rows of the pricing table on the home page, straight from the tour data. */
export const tourPriceRows: TourPriceRow[] = bookableTours.map((t) => {
  const child = t.pricing.find((p) => p.group.toLowerCase().includes('children'))
  const group = t.pricing.find((p) => p.group.includes('11+'))
  const adult =
    t.pricing.find((p) => p !== child && p !== group && !p.group.startsWith('1 guest')) ?? t.pricing[0]
  const percent = group?.note?.match(/(\d+)%/)?.[1]
  return {
    slug: t.slug,
    name: t.minGuests ? `${t.shortTitle} *` : t.shortTitle,
    adult: `$${adult.price}`,
    group: group ? `$${group.price}` : '—',
    discount: percent ? `−${percent}%` : '',
    child: child ? `$${child.price}` : '—',
  }
})

/** Tours that are announced but not bookable yet — used for the pricing footnote. */
export const comingSoonTours: Tour[] = tours.filter((t) => t.comingSoon)

export const categoryLabels: Record<TourCategory, string> = {
  food: 'Food Tours',
  history: 'History & Culture',
  combo: 'Food + Sightseeing',
}
