// ALL EDITABLE CONTENT LIVES HERE.
// REAL = taken from joets.in / public listings. PLACEHOLDER = invented sample, replace before launch.

export const business = {
  // REAL (joets.in)
  name: "Joet's",
  tagline: "Guest House, Bar & Restaurant",
  location: "Bogmalo Beach, Goa",
  address: "Joet's Guest House, Baillichall ward, Vasco da Gama - 403806, Goa, India",
  phone: "+91 95886 46421",
  whatsappNumber: "919588646421", // digits only, country code first. Confirm this number takes WhatsApp.
  email: "joets@sancharnet.in",
  hours: "11:30 - 15:30 & 18:30 - 12 midnight", // "Working Hours" on joets.in (site does not say which service)
  mapQuery: "Joet's Guest House Bogmalo Beach Goa",
};

export const hero = {
  // REAL: all text below is from joets.in (headline = their "Beach Front Guest House" heading).
  eyebrow: "Bogmalo Beach, Goa",
  headline: "Beach Front Guest House",
  sub: "Behind the bar and restaurant there are 7 suite rooms. Step out of your room onto the sand.",
};

export const facts = [
  // REAL (joets.in)
  { value: "7", label: "Suite rooms" },
  { value: "AC", label: "Air-conditioned bedrooms" },
  { value: "Beach", label: "Step out onto the sand" },
];

export const rooms = {
  title: "The Suites",
  // REAL (joets.in, wording kept close to the site)
  intro:
    "Each room has an air-conditioned bedroom with a separate living room and ensuite toilet and shower, with a side sea view of the Arabian Sea.",
  items: [
    // The site describes all 7 suites the same way and has no suite names.
    // PLACEHOLDER: names and photos. REAL: features/tags (from joets.in).
    { name: "Suite name 1 (placeholder)", blurb: "Air-conditioned bedroom with a separate living room and ensuite toilet and shower.", tags: ["AC bedroom", "Living room", "Ensuite"], tone: "sea", img: "joetsBuilding" },
    { name: "Suite name 2 (placeholder)", blurb: "Superb side sea view of the Arabian Sea, with the luxury of stepping out onto the sand.", tags: ["Sea view", "Beach access"], tone: "sand", img: "joetsBeach" },
    { name: "Suite name 3 (placeholder)", blurb: "Equipped with television, minibar and tea/coffee making facilities.", tags: ["TV", "Minibar", "Tea / coffee"], tone: "sunset", img: "joetsRestaurant" },
  ],
  photoTag: "Placeholder name · photo: joets.in",
  priceNote: "Rates: add here (placeholder)", // PLACEHOLDER. No prices invented.
};

export const amenities = [
  // REAL (joets.in), wording kept close to the site
  { icon: "snow", title: "Air conditioning", text: "Air-conditioned bedroom." },
  { icon: "sofa", title: "Separate living room", text: "Each room has one." },
  { icon: "bath", title: "Ensuite", text: "Toilet and shower." },
  { icon: "tv", title: "Television", text: "Equipped in the rooms." },
  { icon: "mini", title: "Minibar", text: "Equipped in the rooms." },
  { icon: "tea", title: "Tea / coffee", text: "Making facilities." },
  { icon: "wave", title: "Sea view", text: "Superb side view of the Arabian Sea." },
  { icon: "glass", title: "Bar & restaurant", text: "The suites are behind it." },
];

export const dining = {
  // "Bar and restaurant" and the hours are REAL (joets.in "Working Hours"). The description is PLACEHOLDER.
  title: "Bar & Restaurant",
  kicker: "Eat and drink",
  text: "[Placeholder] Describe the bar and restaurant here: menu highlights, specialties, atmosphere.",
  hoursLabel: "Working hours",
  hours: business.hours,
};

export const gallery = [
  // `img` is a key of `images` above. Swap for your own photos any time.
  { label: "Bogmalo Beach", img: "beachHero", span: "tall" },
  { label: "The guest house", img: "joetsBuilding", span: "" },
  { label: "Restaurant, sea view", img: "joetsRestaurant", span: "" },
  { label: "Beach front", img: "joetsBeach", span: "desk-tall" },
  { label: "Bogmalo Beach at sunset", img: "beachSunset", span: "wide" },
];

export const reviews = [
  // PLACEHOLDER sample reviews, NOT real guest quotes. Replace with real ones (with permission).
  { name: "Sample guest", text: "Placeholder review: add a real guest quote here.", stars: 5 },
  { name: "Sample guest", text: "Placeholder review: add a real guest quote here.", stars: 5 },
  { name: "Sample guest", text: "Placeholder review: add a real guest quote here.", stars: 5 },
];

export const cta = {
  title: "Book your beach stay",
  text: "Message us on WhatsApp with your dates and number of guests.",
  prefill: "Hi Joet's! I'd like to check availability for a stay. Dates: ___ Guests: ___",
  button: "Book on WhatsApp",
};

export const marquee = ["Bogmalo Beach", "Goa", "Guest House", "Bar & Restaurant", "7 Suite Rooms"]; // REAL words from joets.in

export const institution = {
  eyebrow: "A Bogmalo institution",
  // REAL: the tagline below is Joet's own line from joets.in
  quote: "Breathtaking ambiance for the best experience at Bogmalo, Goa",
  quoteSource: "From joets.in",
  // PLACEHOLDER: the whole heritage story. Replace with the real history.
  storyTag: "Placeholder story",
  story: "[Placeholder] Tell the Joet's story here: who started it, the first shack on the sand, the regulars who keep coming back. A few warm lines about Bogmalo and the family behind the bar.",
  stats: [
    { value: "[year]", label: "Placeholder: started in" },
    { value: "[number]", label: "Placeholder: years on the beach" },
    { value: "[name]", label: "Placeholder: founding family" },
  ],
};

export const menuBoard = {
  // PLACEHOLDER: no menu is published on joets.in. These rows only show how a menu could look.
  title: "Menu board",
  tag: "Placeholder menu",
  rows: [
    { item: "Dish name", price: "Rs ___" },
    { item: "Dish name", price: "Rs ___" },
    { item: "Dish name", price: "Rs ___" },
    { item: "Drink name", price: "Rs ___" },
  ],
};

export const guestbook = {
  // PLACEHOLDER. Replace with real, permitted guest quotes.
  tag: "Placeholder guest book",
  big: "[Placeholder] One great line from a happy guest goes here, big and in quotes.",
};

export const mapNote = "Illustrative sketch, not to scale";

export const demoBanner = "Sample design preview: photos, rates and some text are placeholders";

// ---------- IMAGES ----------
// Hotlinked. Venue photos are from joets.in (their own site assets); beach photos are from Wikimedia Commons.
const J = "https://joets.in/assets/images/";
const W = "https://upload.wikimedia.org/wikipedia/commons/thumb/";
export const images = {
  joetsBuilding: J + "joets-guest-house-bogmalo-beach-goa-02-815x544.png", // joets.in, main photo (guest house building)
  joetsBeach: J + "joets-guest-house-bogmalo-beach-goa-01-815x544.png", // joets.in
  joetsRestaurant: J + "joets-guest-house-bogmalo-beach-goa-03-815x544.png", // joets.in (restaurant, sea view)
  beachHero: W + "1/17/Bogmalo_Beach.jpg/1920px-Bogmalo_Beach.jpg", // Wikimedia Commons
  beachReviews: W + "0/0b/Bogmalo_beach_2.jpg/1920px-Bogmalo_beach_2.jpg", // Wikimedia Commons
  beachSunset: W + "6/6f/Entrance_to_Bogmalo_beach.jpg/1920px-Entrance_to_Bogmalo_beach.jpg", // Wikimedia Commons
};

export const credits = [
  "Guest house, beach and restaurant photos: joets.in (Joet's own website).",
  "\"Bogmalo Beach\" by Mark Sheffield, CC BY-SA 1.0, via Wikimedia Commons (commons.wikimedia.org/wiki/File:Bogmalo_Beach.jpg).",
  "\"Bogmalo beach 2\" by KenWalker, CC BY-SA 3.0, via Wikimedia Commons (commons.wikimedia.org/wiki/File:Bogmalo_beach_2.jpg).",
  "\"Entrance to Bogmalo beach\" by SerChevalerie, CC0, via Wikimedia Commons (commons.wikimedia.org/wiki/File:Entrance_to_Bogmalo_beach.jpg).",
];
