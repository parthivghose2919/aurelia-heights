/* ============================================================
   EVERYTHING YOU CHANGE FOR A CLIENT IS IN THIS ONE FILE.
   Keep the quotes and commas. After a change, refresh the page.
   All names, sizes and statuses below are made-up samples.
   ============================================================ */
window.SITE = {

  /* 1. The project */
  brandBig:   "AURELIA HEIGHTS",       // logo, first line (up to about 15 letters)
  brandSmall: "LUXURY RESIDENCES",     // logo, second line
  title:      "Aurelia Heights | Luxury Residences in New Town, Kolkata",   // browser tab
  location:   "New Town, Kolkata",     // used in the WhatsApp messages

  /* >>> NO NUMBER YET: ADD ONE BEFORE LAUNCH. This is the only place to change it. <<<
     While it is empty, the WhatsApp buttons and contact form are hidden, and the visit form says that messages are switched off.
     91 + the 10 digit mobile number. Digits only: no +, spaces or dashes. */
  whatsapp:   "",
  demoLabel:  "Demo project",          // small label at the bottom. Write "" to hide it when the project is real

  /* Words on the home page */
  home: {
    headline: "Quiet, light-filled homes above the park",
    introTitle: "About Aurelia Heights",
    introText: "Two sculpted towers, set in open green. Choose from four kinds of home, each with a private terrace to end the day on.",
    introMore: "Walk around the towers in 3D, step inside the rooms and see which floors are free, all before you visit.",
    visitTitle: "Come and see it in person",
    visitText: "Choose a day and an hour that suits you. We will show you the residence you like best."
  },

  /* 2. Colours */
  gold:     "#C9A45C",
  goldSoft: "#E0C48A",
  dark:     "#17202A",

  /* 3. THE FOUR HOMES ON THE HOME PAGE. Change a size, price or picture here and the card,
        the filter button, the details window, the 3D tour, the booking form and the WhatsApp messages all follow.
        size and terrace are numbers in sq ft, without commas. price is text, shown exactly as written.
        photos: [file in assets/home, what the picture shows]. The first one is on the card. */
  homesTitle: "Find your home",
  priceNote:  "Indicative demonstration price",      // shown under every price and in every enquiry
  homes: [
    {
      id: "1bhk", filter: "1 BHK", name: "1 BHK Apartment",
      size: 750, terrace: 60, bedrooms: 1, price: "₹95 Lakh",
      line: "A calm, compact home with a terrace for your morning tea.",
      photos: [["bedroom.webp", "Bedroom with a green headboard"], ["window-seat.webp", "Chair by a curved window"], ["residence.webp", "Curved balconies at sunset"]]
    },
    {
      id: "2bhk", filter: "2 BHK", name: "2 BHK Apartment",
      size: 1100, terrace: 120, bedrooms: 2, price: "₹1.45 Crore",
      line: "Space for a couple or a young family, with a second bedroom for guests.",
      photos: [["dining.webp", "Kitchen and dining area"], ["second-bedroom.webp", "Bedroom with a wood wall"], ["residence.webp", "Curved balconies at sunset"]]
    },
    {
      id: "3bhk", filter: "3 BHK", name: "3 BHK Apartment",
      size: 1450, terrace: 220, bedrooms: 3, price: "₹1.85 Crore",
      line: "A family home with a terrace made for long evenings together.",
      photos: [["living.webp", "Living room with a round sofa"], ["master.webp", "Main bedroom"], ["kitchen.webp", "Kitchen with a green stone island"]]
    },
    {
      id: "4bhk", filter: "4 BHK Penthouse", name: "4 BHK Luxury Penthouse",
      size: 3200, terrace: 900, bedrooms: 4, price: "₹4.75 Crore",
      line: "The largest home at Aurelia Heights, with four bedrooms and the widest terrace.",
      penthouse: true,                               // gives this card the dark, full-width look
      photos: [["penthouse.webp", "Top floors against the evening sky"], ["salon.webp", "Lounge with a ring chandelier"], ["skyspa.webp", "Lit pool by the windows"], ["long-table.webp", "Long dining table"]]
    }
  ],

  /* 4. The two towers. floors = one name for each floor, from the first floor up.
        Tower A has 16 floors, Tower B has 20 (the last one is the penthouse). Do not add or remove names.
        status = FLOOR AVAILABILITY. List only the floors that are "Sold" or "Reserved". Every other floor shows "Available".
        The home page, 3D tour, booking form and WhatsApp messages all use it. Sold floors cannot be enquired about.
        types = which of the four homes is on each floor. 1: "1bhk", 9: "2bhk" means 1 BHK from floor 1, then 2 BHK from floor 9 up.
        Keep floor 20 of Tower B as the penthouse. */
  towers: {
    A: {
      name: "Tower A",
      types: { 1: "1bhk", 9: "2bhk" },
      floors: ["Willow", "Juniper", "Cedar", "Laurel", "Magnolia", "Jasmine", "Cypress", "Olive", "Acacia", "Linden", "Maple", "Amber", "Topaz", "Opal", "Pearl", "Halo"],
      status: { 1: "Sold", 2: "Sold", 3: "Sold", 4: "Reserved" }
    },
    B: {
      name: "Tower B",
      types: { 1: "2bhk", 10: "3bhk", 20: "4bhk" },
      floors: ["Prelude", "Garden", "Lawn", "Fairway", "Orchard", "Canopy", "Terrace", "Lakeview", "Meadow", "Solstice", "Cascade", "Meridian", "Vista", "Horizon", "Aurora", "Panorama", "Celeste", "Skyline", "Summit", "Crown"],
      status: { 1: "Sold", 2: "Sold", 3: "Reserved" }
    }
  },

  /* 5. Rooms: [name, small line]. The pictures are assets/pano/<word on the left>.jpg */
  rooms: {
    living:  ["Living room", "Sunken-style lounge, skyline view"],
    master:  ["Master bedroom", "Backlit amber onyx"],
    kitchen: ["Kitchen & dining", "Green stone island"],
    guest:   ["Second bedroom", "Park facing"],
    third:   ["Third bedroom", "Morning light"],   // only in the 3 BHK; uses the picture suite.jpg
    bath:    ["Spa bath", "Freestanding tub"],
    salon:   ["Grand salon", "Ring chandelier"],
    skyspa:  ["Sky spa", "Lit pool under the sky"],
    gallery: ["Dining gallery", "Table for ten"],
    suite:   ["Master suite", "Morning light"],
    // The other penthouse rooms. ph2, ph3 and phbath use the pictures master, guest and bath.
    ph2:     ["Second bedroom", "Backlit amber onyx"],
    ph3:     ["Third bedroom", "Park facing"],
    ph4:     ["Fourth bedroom", "Blue and gold accents"],
    phbath:  ["Master bath", "Freestanding tub"]
  },

  /* 7. The other home page sections. Add, change or remove lines, keeping the quotes and commas.
        icon: towers, homes, terrace, glass, garden, view.   image and photo names are files in assets/home */
  highlightsTitle: "Project highlights",
  highlights: [
    { icon: "towers",  name: "Two towers",               line: "Tower A has 16 floors and Tower B has 20." },
    { icon: "homes",   name: "Four kinds of home",       line: "From a 1 BHK apartment to a 4 BHK penthouse." },
    { icon: "terrace", name: "A terrace for every home", line: "Private outdoor space, from 60 to 900 sq ft." },
    { icon: "glass",   name: "Curved glass",             line: "Wide windows that follow the shape of the towers." },
    { icon: "garden",  name: "Green arrival",            line: "Lawns, trees and a fountain court by the entrance." },
    { icon: "view",    name: "See it before you visit",  line: "Explore both towers in 3D and rooms in 360 degrees." }
  ],

  amenitiesTitle: "Amenities",
  amenitiesNote: "Illustrative demonstration features, not confirmed commitments.",
  amenities: [
    { name: "Swimming pool",          line: "Loungers and shade beside the lawn",       image: "pool.webp" },
    { name: "Modern gym",             line: "Cardio and weights with a view",           image: "gym.webp" },
    { name: "Landscaped gardens",     line: "Trees and open lawns around the towers",   image: "garden.webp" },
    { name: "Clubhouse",              line: "A lounge to host friends and neighbours",  image: "clubhouse.webp" },
    { name: "Children's play area",   line: "Swings, a slide and soft ground",          image: "play.webp" },
    { name: "24/7 security",          line: "A staffed entrance, day and night",        image: "lobby.webp" },
    { name: "Dedicated parking",      line: "A covered drive-in by the door",           image: "parking.webp" },
    { name: "Rooftop relaxation area", line: "Sofas and a fire bowl under the sky",     image: "rooftop.webp" }
  ],

  /* room (if there is one) adds the 360 button in the picture viewer.
     If you change a picture file, also delete the file with the same name in assets/home/small (the copy for phones) */
  galleryTitle: "Gallery",
  gallery: [
    { image: "night.webp",          caption: "Both towers after sunset" },
    { image: "fountain.webp",       caption: "Fountain court" },
    { image: "lobby.webp",          caption: "Main entrance" },
    { image: "aerial.webp",         caption: "The towers and gardens from above" },
    { image: "facade.webp",         caption: "Curved balconies" },
    { image: "living.webp",         caption: "Living room",         room: "living" },
    { image: "dining.webp",         caption: "Kitchen and dining",  room: "kitchen" },
    { image: "bedroom.webp",        caption: "Second bedroom",         room: "guest" },
    { image: "long-table.webp",     caption: "Dining gallery",      room: "gallery" },
    { image: "second-bedroom.webp", caption: "Master suite",        room: "suite" },
    { image: "clubhouse.webp",      caption: "Grand salon",         room: "salon" }
  ],

  place: {
    title: "New Town, Kolkata",
    text: "Aurelia Heights is set in New Town, a planned township in the Kolkata area of West Bengal.",
    address: "",                       // the exact site address, when you have it. While empty, visitors are asked to enquire
    mapSearch: "New Town, Kolkata"     // what the Google Maps button looks for. Use the exact address later
  },

  plansTitle: "Floor plans",
  plansNote: "Illustrative layout, not to scale. This is not an approved floor plan.",

  /* {types}, {prices}, {amenities}, {available} and {floors} are filled in from the lists above, so they stay correct */
  faqTitle: "Questions and answers",
  faq: [
    { q: "What types of apartments are there?", a: "There are four: {types}. Each one has a private terrace." },
    { q: "Are the prices final?", a: "No. They are indicative demonstration prices: {prices}. Please ask us for the current price before you decide." },
    { q: "What amenities are shown?", a: "This website shows: {amenities}. They are illustrative demonstration features, not confirmed commitments." },
    { q: "How do I know if a floor is available?", a: "Go to Choose your floor, pick a tower and select a floor. Green is available, orange is reserved and red is sold. This website now shows {available} of {floors} floors as available." },
    { q: "Can I ask about a reserved floor?", a: "Yes. You can enquire about a reserved floor in case it becomes free. Sold floors cannot be enquired about." },
    { q: "How do I book an apartment?", a: "Choose a floor and press Enquire Now. WhatsApp opens with the details filled in, ready for you to send. This website does not take bookings or payments." },
    { q: "How do I arrange a site visit?", a: "Press Schedule a Site Visit, choose a day and a time, and send the message on WhatsApp. Your visit is confirmed only when our team replies." },
    { q: "Are the pictures and floor plans real?", a: "The pictures are computer-generated and the floor plans are illustrative. The finished building may look different." }
  ],

  contactTitle: "Send an enquiry",

  /* 6. Arrival: [name, small line] */
  arrival: {
    "entrance":      ["Entrance", "Double-height lobby"],
    "fountain":      ["Fountain court", "Drop-off by the water"],
    "porte-cochere": ["Porte-cochère", "Private drive-in"]
  }
};
