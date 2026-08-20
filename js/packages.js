/* ==========================================================================
   HAYAT TRAVEL AGENCY — PACKAGES & DESTINATIONS REST API INTEGRATION
   ========================================================================== */

const staticPackagesData = [
  {
    id: "pkg-1",
    title: "Dubai Luxury Escape",
    category: "Honeymoon",
    destination: "Dubai, UAE",
    duration: "5 Days / 4 Nights",
    hotel: "5 Star Atlantis The Palm",
    flight: "Emirates Direct Flight",
    transport: "Luxury SUV Transfers",
    meals: "Breakfast & Yacht Dinner",
    pricePkr: 185000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival in Dubai & Luxury Limousine Airport Transfer",
      "Day 2: Morning Dubai City Tour & Burj Khalifa 124th Floor View",
      "Day 3: VIP Desert Safari with BBQ Dinner & Dune Bashing",
      "Day 4: Sunset Marina Luxury Yacht Cruise & Dinner",
      "Day 5: Souk Madinat Jumeirah Shopping & Airport Departure"
    ],
    inclusions: ["5-Star Hotel Stay", "Direct Flight Tickets", "Daily Buffet Breakfast", "Desert Safari Ticket", "Dubai Visa Assistance"],
    exclusions: ["Personal Expenses", "Tourism Dirham Fee", "Travel Insurance"]
  },
  {
    id: "pkg-2",
    title: "VIP Executive Umrah Package",
    category: "Umrah",
    destination: "Saudi Arabia",
    duration: "10 Days / 9 Nights",
    hotel: "Clock Tower Makkah & Oberoi Madinah",
    flight: "Saudi Arabian Airlines",
    transport: "Private GMC Suburban",
    meals: "Full Board Luxury Buffet",
    pricePkr: 345000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    haramDistance: "0 Metres (Haram Facing)",
    itinerary: [
      "Day 1: Direct Flight to Jeddah, Private GMC Transfer to Makkah Clock Tower Hotel, Perform Umrah",
      "Day 2-5: Ibadat in Masjid al-Haram, Historical Makkah Ziyarat Tour",
      "Day 6: Transfer via Haramain High Speed Bullet Train to Madinah Munawwarah",
      "Day 7-9: Prayers in Masjid an-Nabawi & Rawdah Sharif Entry, Madinah Ziyarat",
      "Day 10: Departure from Madinah Airport to Pakistan"
    ],
    inclusions: ["Umrah Visa with Insurance", "5-Star Haram Facing Hotels", "Bullet Train Tickets", "Guided Ziyarat Tour", "Full Board Meals"],
    exclusions: ["Personal Shopping", "Extra Baggage Charges"]
  },
  {
    id: "pkg-3",
    title: "Istanbul & Cappadocia Magical Tour",
    category: "International",
    destination: "Turkey",
    duration: "7 Days / 6 Nights",
    hotel: "Cave Resort & Hilton Istanbul",
    flight: "Turkish Airlines",
    transport: "AC Tourist Coach",
    meals: "Breakfast & Bosphorus Dinner",
    pricePkr: 240000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival in Istanbul & Bosphorus Sunset Cruise",
      "Day 2: Hagia Sophia, Blue Mosque & Grand Bazaar Tour",
      "Day 3: Flight to Cappadocia, Underground City Exploration",
      "Day 4: Hot Air Balloon Flight at Sunrise & Cave Hotel Stay",
      "Day 5: Goreme Open Air Museum & Return Flight to Istanbul",
      "Day 6: Taksim Square & Istiklal Street Shopping",
      "Day 7: Departure to Airport"
    ],
    inclusions: ["Turkey Sticker Visa", "Domestic Flights", "Hot Air Balloon Flight", "4-Star & Cave Hotels", "Guided Tours"],
    exclusions: ["Tips for Tour Guide", "Lunch Drinks"]
  },
  {
    id: "pkg-4",
    title: "Maldives Overwater Bungalow Retreat",
    category: "Honeymoon",
    destination: "Maldives",
    duration: "5 Days / 4 Nights",
    hotel: "5 Star Luxury Island Villa",
    flight: "SriLankan Airlines / Qatar Airways",
    transport: "Speedboat & Seaplane Transfer",
    meals: "All Inclusive Dining & Drinks",
    pricePkr: 390000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival at Male International Airport, Scenic Seaplane Transfer to Resort Villa",
      "Day 2: Private Snorkeling with Sea Turtles & Floating Breakfast",
      "Day 3: Sunset Dolphin Cruise & Beachside Romantic Candlelight Dinner",
      "Day 4: Spa Massage Treatment & Water Sports Activities",
      "Day 5: Farewell Breakfast & Speedboat Transfer to Airport"
    ],
    inclusions: ["Overwater Villa Stay", "Seaplane Transfers", "All Inclusive Meals", "Sunset Dolphin Cruise", "On Arrival Visa"],
    exclusions: ["Scuba Diving Certification Fee"]
  },
  {
    id: "pkg-5",
    title: "Baku & Azerbaijan Caucasus Explorer",
    category: "International",
    destination: "Azerbaijan",
    duration: "6 Days / 5 Nights",
    hotel: "5 Star Fairmont Baku Flame Towers",
    flight: "Azerbaijan Airlines Direct Flight",
    transport: "AC Luxury Coach",
    meals: "Breakfast & Flame Towers Dinner",
    pricePkr: 198000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Direct Flight to Baku & Transfer to Flame Towers Hotel",
      "Day 2: Icherisheher Old City, Maiden Tower & Nizami Street Tour",
      "Day 3: Gobustan Mud Volcanoes & Ateshgah Fire Temple Excursion",
      "Day 4: Scenic Cable Car & Mountain Resort Day in Shahdag",
      "Day 5: Heydar Aliyev Center & Caspian Sea Sunset Yacht Cruise",
      "Day 6: Souvenir Shopping & Departure Airport Transfer"
    ],
    inclusions: ["Azerbaijan E-Visa", "5-Star Flame Towers Hotel", "Direct Flight Tickets", "Guided Excursions", "Daily Breakfast"],
    exclusions: ["Personal Shopping", "Tips for Guide"]
  },
  {
    id: "pkg-6",
    title: "Malaysia & Langkawi Island Getaway",
    category: "Honeymoon",
    destination: "Malaysia",
    duration: "7 Days / 6 Nights",
    hotel: "Petronas Suite & Langkawi Beach Resort",
    flight: "Batik Air / Malaysia Airlines",
    transport: "Private Sedan & Ferry Transfers",
    meals: "Daily Buffet Breakfast & Beach BBQ",
    pricePkr: 215000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival in Kuala Lumpur & Petronas Twin Towers Skybridge View",
      "Day 2: Batu Caves, Genting Highlands Cable Car & Theme Park",
      "Day 3: Flight to Langkawi Island & Check-in Beach Resort",
      "Day 4: Langkawi Sky Bridge, Cable Car & Island Hopping Speedboat",
      "Day 5: Eagle Square, Mangrove Forest Boat Tour & Sunset Cruise",
      "Day 6: Free Shopping in Duty-Free Langkawi",
      "Day 7: Departure Flight Back to Pakistan"
    ],
    inclusions: ["Malaysia E-Visa", "Domestic Flights", "Beach Resort Stay", "Island Hopping Tour", "Daily Breakfast"],
    exclusions: ["Tourism Tax"]
  },
  {
    id: "pkg-7",
    title: "Switzerland & Paris Alpine Romance Tour",
    category: "Honeymoon",
    destination: "Switzerland & France",
    duration: "8 Days / 7 Nights",
    hotel: "5 Star Interlaken Resort & Paris City Hotel",
    flight: "Qatar Airways / Emirates",
    transport: "Eurail First-Class Express Pass",
    meals: "Breakfast & Seine River Dinner Cruise",
    pricePkr: 520000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Flight to Paris, Check-in & Evening Eiffel Tower Lights View",
      "Day 2: Louvre Museum, Arc de Triomphe & Seine River Dinner Cruise",
      "Day 3: TGV Bullet Train to Zurich & Interlaken Lakes Gateway",
      "Day 4: Mount Titlis Cable Car & Snow Glaciers Experience",
      "Day 5: Jungfraujoch Top of Europe Train & Alpine Village Tour",
      "Day 6: Scenic GoldenPass Train to Geneva Lake Front",
      "Day 7: Old Town Geneva Shopping & Clock Tower Visit",
      "Day 8: Airport Transfer & Return Flight"
    ],
    inclusions: ["Schengen Visa Filing", "First-Class Eurail Pass", "Mount Titlis & Jungfrau Tickets", "5-Star Hotels", "Seine Cruise"],
    exclusions: ["City Tourist Taxes"]
  },
  {
    id: "pkg-8",
    title: "Thailand Phuket & Bangkok Paradise",
    category: "International",
    destination: "Thailand",
    duration: "6 Days / 5 Nights",
    hotel: "Hilton Phuket & Marriott Bangkok",
    flight: "TG Thai Airways Direct",
    transport: "Speedboat & AC Coach",
    meals: "Daily Buffet Breakfast",
    pricePkr: 178000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival in Phuket, VIP Airport Transfer & Patong Beach Resort",
      "Day 2: Phi Phi Islands Speedboat Tour & Maya Bay Snorkeling",
      "Day 3: James Bond Island Tour, Kayaking & Sunset Dinner",
      "Day 4: Flight to Bangkok, Grand Palace & Emerald Buddha Visit",
      "Day 5: Floating Market & Siam Paragon Luxury Shopping",
      "Day 6: Bangkok Departure Airport Transfer"
    ],
    inclusions: ["Thailand E-Visa", "Domestic Flights", "Phi Phi Islands Tour", "4-Star Beach Resorts", "Daily Breakfast"],
    exclusions: ["National Park Fees"]
  },
  {
    id: "pkg-9",
    title: "Ramadan Special 15-Day Premium Umrah",
    category: "Umrah",
    destination: "Saudi Arabia",
    duration: "15 Days / 14 Nights",
    hotel: "Pullman Zamzam Makkah & Dar Al Taqwa Madinah",
    flight: "Saudi Arabian Airlines Direct",
    transport: "Haramain Bullet Train & GMC",
    meals: "Suhoor & Iftar Buffet Included",
    pricePkr: 385000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    haramDistance: "0 Metres (Haram Facing)",
    itinerary: [
      "Day 1: Flight to Jeddah, Haramain Bullet Train to Makkah, Perform Umrah",
      "Day 2-8: Ibadat & Taraweeh in Masjid al-Haram, Jabal al-Nour Ziyarat",
      "Day 9: Haramain High Speed Train to Madinah Munawwarah",
      "Day 10-14: Taraweeh Prayers in Masjid an-Nabawi & Rawdah Sharif Entry",
      "Day 15: Madinah Airport Departure to Pakistan"
    ],
    inclusions: ["Umrah Visa with Medical Insurance", "Haram Facing 5-Star Hotels", "Bullet Train Tickets", "Suhoor & Iftar Buffets", "Guided Ziyarat"],
    exclusions: ["Personal Laundry"]
  },
  {
    id: "pkg-10",
    title: "London & UK Royal Heritage Tour",
    category: "Family",
    destination: "United Kingdom",
    duration: "7 Days / 6 Nights",
    hotel: "The Ritz London & Hilton Westminster",
    flight: "British Airways / Virgin Atlantic",
    transport: "Private Chauffeur & London Eye Capsule",
    meals: "Breakfast & Thames Cruise High Tea",
    pricePkr: 465000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Heathrow Airport VIP Chauffeur transfer to The Ritz London",
      "Day 2: Big Ben, London Eye Private Capsule & Westminster Abbey",
      "Day 3: Tower Bridge, Buckingham Palace Changing of Guard & Thames Cruise",
      "Day 4: Day trip to Windsor Castle & Oxford University",
      "Day 5: Oxford Street, Harrods Shopping & West End Theatre",
      "Day 6: Greenwich Royal Observatory & Hyde Park Stroll",
      "Day 7: Airport Transfer & Return Flight"
    ],
    inclusions: ["UK Visa File Assistance", "5-Star Luxury Hotels", "London Eye VIP Tickets", "Thames River Cruise", "Daily Breakfast"],
    exclusions: ["City Tourist Tax", "Lunch & Dinners"]
  },
  {
    id: "pkg-11",
    title: "Bali & Indonesia Tropical Honeymoon Villa",
    category: "Honeymoon",
    destination: "Bali, Indonesia",
    duration: "6 Days / 5 Nights",
    hotel: "5 Star Private Pool Luxury Villa Ubud & Seminyak",
    flight: "Singapore Airlines / Emirates",
    transport: "Private Luxury SUV Chauffeur",
    meals: "Floating Breakfast, Candlelight Beach Dinner",
    pricePkr: 235000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Denpasar Airport VIP Chauffeur Transfer to Ubud Forest Villa",
      "Day 2: Floating Breakfast in Private Pool & Bali Jungle Swing Experience",
      "Day 3: Tegenungan Waterfall, Sacred Monkey Forest & Balinese Spa",
      "Day 4: Transfer to Seminyak Beach Resort & Sunset Beach Club",
      "Day 5: Nusa Penida Island Speedboat Day Tour & Kelingking T-Rex Beach",
      "Day 6: Jimbaran Bay Candlelight Seafood Dinner & Airport Transfer"
    ],
    inclusions: ["Indonesia E-Visa", "Private Pool Villa Stay", "Floating Breakfast & Candlelight Dinner", "Nusa Penida Speedboat Tour", "Balinese Spa Treatment"],
    exclusions: ["Personal Expenses", "Water Sports Tips"]
  },
  {
    id: "pkg-12",
    title: "Egypt Cairo & Nile Luxury Cruise Adventure",
    category: "Adventure",
    destination: "Egypt",
    duration: "8 Days / 7 Nights",
    hotel: "5 Star Marriott Mena House (Pyramids View) & Nile Cruise Ship",
    flight: "EgyptAir / Qatar Airways",
    transport: "Private AC VIP Coach & Nile Cruise Ship",
    meals: "Full Board 3-Time Gourmet Dining on Cruise",
    pricePkr: 310000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Arrival in Cairo & Check-in at 5-Star Hotel with Giza Pyramids View",
      "Day 2: Great Pyramids of Giza, Sphinx Camel Safari & Egyptian Museum",
      "Day 3: Flight to Luxor, Embark on 5-Star Nile Cruise Ship",
      "Day 4: Valley of the Kings, Karnak & Luxor Temples Guided Tour",
      "Day 5: Sailing to Edfu & Kom Ombo Temples on the River Nile",
      "Day 6: Aswan High Dam, Philae Temple & Felucca Sailboat Ride",
      "Day 7: Flight back to Cairo, Khan el-Khalili Bazaar Shopping",
      "Day 8: Cairo Airport Departure"
    ],
    inclusions: ["Egypt Tourist Visa", "Domestic Flights (Cairo-Luxor-Aswan)", "5-Star Nile Cruise Ship Cabin", "Pyramids & Sphinx Camel Tour", "Full Board Meals on Cruise"],
    exclusions: ["Entry inside King Tut Tomb", "Personal Tips"]
  },
  {
    id: "pkg-13",
    title: "Qatar & Doha Luxury Stopover Experience",
    category: "Family",
    destination: "Qatar",
    duration: "4 Days / 3 Nights",
    hotel: "5 Star St. Regis Doha / Marsa Malaz Kempinski The Pearl",
    flight: "Qatar Airways Direct Flight",
    transport: "Private Luxury SUV Transfers",
    meals: "Daily Gourmet Breakfast & Katara Dhow Dinner",
    pricePkr: 165000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1578895210405-907db486c111?q=80&w=800&auto=format&fit=crop",
    available: true,
    featured: true,
    itinerary: [
      "Day 1: Hamad International Airport VIP Meet & Greet, Check-in The Pearl",
      "Day 2: Souq Waqif, National Museum of Qatar & Katara Cultural Village",
      "Day 3: Inland Sea Desert Dune Bashing & Arabian Camel Riding Safari",
      "Day 4: Doha Corniche Dhow Cruise, Shopping & Airport Transfer"
    ],
    inclusions: ["Qatar Free E-Visa / Entry", "5-Star Luxury Resort Stay", "Desert Safari with Dune Bashing", "Dhow Cruise Dinner", "Daily Breakfast"],
    exclusions: ["Personal Shopping"]
  }
];

const staticDestinationsData = [
  { country: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop", startPrice: 185000, rating: 4.9, desc: "Modern skyline, desert adventures & luxury shopping." },
  { country: "Saudi Arabia", image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=600&auto=format&fit=crop", startPrice: 195000, rating: 5.0, desc: "Sacred Umrah & Hajj pilgrimages with VIP luxury." },
  { country: "Turkey", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=600&auto=format&fit=crop", startPrice: 240000, rating: 4.8, desc: "Historic mosques, Bosphorus cruises & hot air balloons." },
  { country: "Malaysia", image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=600&auto=format&fit=crop", startPrice: 175000, rating: 4.7, desc: "Lush rainforests, pristine islands & iconic skyscrapers." },
  { country: "Azerbaijan", image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=600&auto=format&fit=crop", startPrice: 198000, rating: 4.9, desc: "Flame Towers, Caspian Sea cruises & Shahdag mountains." },
  { country: "Switzerland", image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=600&auto=format&fit=crop", startPrice: 520000, rating: 5.0, desc: "Alpine glaciers, Jungfraujoch train & Interlaken lakes." }
];

let globalPackagesList = staticPackagesData;

document.addEventListener('DOMContentLoaded', () => {
  renderDestinations();
  renderPackages('all');
  initPackageFilters();
});

/* RENDER DESTINATIONS */
async function renderDestinations() {
  const container = document.getElementById('destinations-container');
  if (!container) return;

  let dests = staticDestinationsData;

  try {
    const res = await HTA_API.getDestinations();
    if (res.success && res.destinations && res.destinations.length > 0) {
      dests = res.destinations;
    }
  } catch (err) {
    // Fallback to static
  }

  const favorites = getFavorites();
  const currentCurr = localStorage.getItem('hta_currency') || 'PKR';
  const currObj = currencyRates[currentCurr] || currencyRates.PKR;

  container.innerHTML = dests.map(dest => {
    const isFav = favorites.includes(dest.country || dest.name);
    const convertedPrice = Math.round((dest.startPrice || dest.start_price || 185000) * currObj.rate);

    return `
      <div class="destination-card tilt-card-3d">
        <div class="destination-img-box">
          <img src="${dest.image}" alt="${dest.country || dest.name}" class="destination-img" loading="lazy">
          <span class="destination-badge">${dest.country || dest.name}</span>
          <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite('${dest.country || dest.name}')">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        <div class="destination-content">
          <div class="destination-meta">
            <span class="rating"><i class="fa-solid fa-star"></i> ${dest.rating || 4.8}</span>
          </div>
          <h3 class="destination-title">${dest.country || dest.name}</h3>
          <p class="destination-desc">${dest.desc || dest.description || 'Explore stunning locations.'}</p>
          <div class="destination-footer">
            <div class="price-tag">
              Starting from
              <strong data-price-pkr="${dest.startPrice || dest.start_price || 185000}">${currObj.symbol}${convertedPrice.toLocaleString()}</strong>
            </div>
            <button class="btn btn-sm btn-gold btn-3d" onclick="filterByDestination('${dest.country || dest.name}')">View Packages</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.init3DCardTiltPhysics) window.init3DCardTiltPhysics();
}

/* RENDER PACKAGES */
async function renderPackages(categoryFilter = 'all', searchQuery = '') {
  const container = document.getElementById('packages-container');
  if (!container) return;

  try {
    const res = await HTA_API.getPackages(categoryFilter, searchQuery);
    if (res.success && res.packages) {
      globalPackagesList = res.packages;
    }
  } catch (err) {
    globalPackagesList = staticPackagesData;
  }

  let filtered = globalPackagesList;

  if (categoryFilter !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
  }

  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.destination.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
      <i class="fa-solid fa-plane-slash" style="font-size: 3rem; margin-bottom: 1rem; color: var(--gold-primary);"></i>
      <h3>No packages found</h3>
      <p>Try searching for a different destination or category.</p>
    </div>`;
    return;
  }

  const currentCurr = localStorage.getItem('hta_currency') || 'PKR';
  const currObj = currencyRates[currentCurr] || currencyRates.PKR;

  container.innerHTML = filtered.map(pkg => {
    const convertedPrice = Math.round((pkg.pricePkr || pkg.price) * currObj.rate);
    const itineraryList = (pkg.itinerary || [
      `Day 1: Direct Flight to ${pkg.destination} & Luxury SUV Hotel Transfer`,
      `Day 2: Full Day City Sightseeing & Landmark Tour`,
      `Day 3: Guided Excursion & Gourmet Dining Experience`,
      `Day 4: Free Shopping & Leisure Time`,
      `Day 5: Airport Departure Transfer`
    ]).slice(0, 4).map(item => `<li><i class="fa-solid fa-check-circle"></i> ${item}</li>`).join('');

    return `
      <div class="card-3d-flip-container tilt-card-3d">
        <div class="card-3d-inner">
          <!-- 3D FRONT FACE -->
          <div class="card-3d-front package-card">
            <div class="package-img-box">
              <img src="${pkg.image}" alt="${pkg.title}" class="package-img" loading="lazy">
              <span class="package-duration"><i class="fa-regular fa-clock"></i> ${pkg.duration}</span>
            </div>
            <div class="package-content">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <span style="font-size: 0.8rem; font-weight: 700; color: var(--gold-primary); text-transform: uppercase;">${pkg.category}</span>
                <span class="rating"><i class="fa-solid fa-star"></i> ${pkg.rating || 4.8}</span>
              </div>
              <h3 class="package-title">${pkg.title}</h3>
              
              <div class="package-specs">
                <div class="spec-item"><i class="fa-solid fa-hotel"></i> ${pkg.hotel}</div>
                <div class="spec-item"><i class="fa-solid fa-plane"></i> ${pkg.flight || 'Direct Flight'}</div>
                <div class="spec-item"><i class="fa-solid fa-car"></i> ${pkg.transport || 'AC Transport'}</div>
                <div class="spec-item"><i class="fa-solid fa-utensils"></i> ${pkg.meals || 'Daily Breakfast'}</div>
              </div>

              <div class="package-footer">
                <div class="price-tag">
                  Starting from
                  <strong data-price-pkr="${pkg.pricePkr || pkg.price}">${currObj.symbol}${convertedPrice.toLocaleString()}</strong>
                </div>
                <div style="display: flex; gap: 0.4rem;">
                  <button class="btn btn-sm btn-outline" onclick="window.flip3DCard(this)"><i class="fa-solid fa-rotate"></i> 3D Plan</button>
                  <button class="btn btn-sm btn-gold btn-3d" onclick="openBookingModal('${pkg.title}', ${pkg.pricePkr || pkg.price}, '${pkg.id}')">Book Now</button>
                </div>
              </div>
            </div>
          </div>

          <!-- 3D BACK FACE (ITINERARY DETAILS) -->
          <div class="card-3d-back">
            <div>
              <div class="card-3d-back-header">
                <div class="card-3d-back-title"><i class="fa-solid fa-compass"></i> ${pkg.title}</div>
                <button class="btn btn-sm btn-outline" onclick="window.flip3DCard(this)"><i class="fa-solid fa-xmark"></i> Close</button>
              </div>
              <div style="font-size: 0.82rem; font-weight: 700; color: var(--gold-primary); margin-bottom: 8px;">
                <i class="fa-solid fa-calendar-check"></i> Day-by-Day 3D Itinerary Highlights:
              </div>
              <ul class="card-3d-back-timeline">
                ${itineraryList}
              </ul>
            </div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; border-top: 1px solid var(--border-color); padding-top: 8px;">
                <strong>Includes:</strong> ${(pkg.inclusions || ["5-Star Hotel", "Flight Tickets", "Transfers"]).join(', ')}
              </div>
              <button class="btn btn-gold btn-3d" style="width: 100%;" onclick="openBookingModal('${pkg.title}', ${pkg.pricePkr || pkg.price}, '${pkg.id}')">
                <i class="fa-solid fa-paper-plane"></i> Book Package Now
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.init3DCardTiltPhysics) window.init3DCardTiltPhysics();
}

/* PACKAGE FILTERS */
function initPackageFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      const cat = e.target.getAttribute('data-filter');
      renderPackages(cat);
    });
  });

  const searchInput = document.getElementById('global-package-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeTab = document.querySelector('.filter-tab.active');
      const activeCat = activeTab ? activeTab.getAttribute('data-filter') : 'all';
      renderPackages(activeCat, e.target.value);
    });
  }
}

function filterByDestination(countryName) {
  const pkgSection = document.getElementById('packages');
  if (pkgSection) {
    pkgSection.scrollIntoView({ behavior: 'smooth' });
  }
  renderPackages('all', countryName);
}

/* FAVORITES SYSTEM */
function getFavorites() {
  return JSON.parse(localStorage.getItem('hta_favorites') || '[]');
}

function toggleFavorite(name) {
  let favs = getFavorites();
  if (favs.includes(name)) {
    favs = favs.filter(item => item !== name);
    showToast(`Removed ${name} from favorites`, 'info');
  } else {
    favs.push(name);
    showToast(`Added ${name} to favorites`, 'success');
  }
  localStorage.setItem('hta_favorites', JSON.stringify(favs));
  renderDestinations();
}

/* PACKAGE DETAILS MODAL BUILDER */
function openPackageDetailsModal(pkgId) {
  const pkg = globalPackagesList.find(p => p.id === pkgId) || staticPackagesData[0];
  if (!pkg) return;

  const currentCurr = localStorage.getItem('hta_currency') || 'PKR';
  const currObj = currencyRates[currentCurr] || currencyRates.PKR;
  const convertedPrice = Math.round((pkg.pricePkr || pkg.price) * currObj.rate);

  const inclusions = Array.isArray(pkg.inclusions) ? pkg.inclusions : ["5-Star Hotel Stay", "Flight Tickets", "Breakfast"];
  const itinerary = Array.isArray(pkg.itinerary) ? pkg.itinerary : ["Day 1: Arrival & Transfer", "Day 2: City Sightseeing Tour", "Day 3: Departure"];

  const modalHtml = `
    <div class="modal-overlay active" id="package-modal-overlay">
      <div class="modal-container" style="max-width: 900px;">
        <div class="modal-header">
          <div>
            <span style="color: var(--gold-primary); font-weight: 700; font-size: 0.85rem;">${pkg.category.toUpperCase()} PACKAGE</span>
            <h2 style="font-size: 1.6rem; font-weight: 800;">${pkg.title}</h2>
          </div>
          <button class="modal-close-btn" onclick="closeModal('package-modal-overlay')">&times;</button>
        </div>
        <div class="modal-body">
          <div style="height: 320px; border-radius: var(--radius-md); overflow: hidden; margin-bottom: 1.5rem;">
            <img src="${pkg.image}" alt="${pkg.title}" style="width: 100%; height: 100%; object-fit: cover;">
          </div>

          <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <div>
              <h4 style="margin-bottom: 0.75rem; font-size: 1.1rem; border-left: 3px solid var(--gold-primary); padding-left: 0.5rem;">Package Itinerary</h4>
              <ul style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
                ${itinerary.map(item => `<li style="font-size: 0.925rem; color: var(--text-muted);"><i class="fa-solid fa-location-dot" style="color: var(--gold-primary); margin-right: 0.5rem;"></i> ${item}</li>`).join('')}
              </ul>

              <h4 style="margin-bottom: 0.75rem; font-size: 1.1rem; border-left: 3px solid var(--emerald); padding-left: 0.5rem;">What's Included</h4>
              <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1.5rem;">
                ${inclusions.map(inc => `<li style="font-size: 0.875rem; color: var(--text-main);"><i class="fa-solid fa-check" style="color: var(--emerald); margin-right: 0.4rem;"></i> ${inc}</li>`).join('')}
              </ul>
            </div>

            <div style="background: var(--bg-main); padding: 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); height: fit-content;">
              <span style="font-size: 0.85rem; color: var(--text-muted);">Package Price</span>
              <h3 style="font-size: 1.8rem; font-weight: 800; color: var(--navy-primary); margin-bottom: 1rem;" data-price-pkr="${pkg.pricePkr || pkg.price}">${currObj.symbol}${convertedPrice.toLocaleString()}</h3>
              
              <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem;">
                <div><i class="fa-solid fa-clock"></i> ${pkg.duration}</div>
                <div><i class="fa-solid fa-hotel"></i> ${pkg.hotel}</div>
                <div><i class="fa-solid fa-plane"></i> ${pkg.flight || 'Direct Flight'}</div>
              </div>

              <button class="btn btn-gold" style="width: 100%;" onclick="closeModal('package-modal-overlay'); openBookingModal('${pkg.title}', ${pkg.pricePkr || pkg.price}, '${pkg.id}')">
                <i class="fa-solid fa-paper-plane"></i> Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const existing = document.getElementById('package-modal-overlay');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  }
}
