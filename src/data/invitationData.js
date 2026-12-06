export const invitationConfig = {
  // Primary Couple details (Youssef & Menna)
  couple: {
    groom: "Youssef",
    groomTitle: "GROOM",
    bride: "Menna",
    brideTitle: "BRIDE",
    coverGroom: "YOUSSEF",
    coverBride: "MENNA",
    primary: "Youssef & Menna",
    initials: "Y & M",
    monogram: "YM",
    ceremonyHeader: "CEREMONY INFO",
    announcementLine1: "WE JOYFULLY ANNOUNCE",
    announcementLine2: "THE ENGAGEMENT OF OUR CHILDREN",
    quote: "Together with our families, we invite you to share our joy as we celebrate our engagement.",
  },

  // Date & Time
  eventDate: {
    display: "December 24, ",
    dayOfWeek: "THURSDAY",
    dayNumber: "24",
    monthName: "DECEMBER",
    year: "2026",
    time: "7:00 PM",
    targetIso: "2026-12-24T19:00:00",
    calendarStartUtc: "20261224T170000Z",
    calendarEndUtc: "20261224T230000Z",
    monthIndex: 11, // 0-based: December = 11
    highlightDay: 24,
  },

  // Venue details
  venue: {
    name: "Laylaty Hall",
    subtitle: "Aviation Club",
    address: "Aviation Club, Heliopolis, Cairo",
    city: "Cairo",
    googleMapsLink: "https://maps.app.goo.gl/H1hq45o4tTk5NwUz8?g_st=ic",
    mapEmbedUrl: "https://maps.google.com/maps?q=Laylaty%20Hall%2C%20Aviation%20Club%2C%20Heliopolis%2C%20Cairo&hl=en&z=15&output=embed",
  },

  // Photos
  gallery: [
    {
      id: 1,
      src: "/images/gallery-1.jpg",
      title: "Gallery photo 1",
    },
    {
      id: 2,
      src: "/images/gallery-2.jpg",
      title: "Gallery photo 2",
    },
    {
      id: 3,
      src: "/images/gallery-3.jpg",
      title: "Gallery photo 3",
    },
    {
      id: 4,
      src: "/images/gallery-4.jpg",
      title: "Gallery photo 4",
    },
  ],

  // Dress Code (Burgundy, Olive, Light Beige)
  dressCode: {
    theme: "Burgundy • Olive • Light Beige",
    palettes: [
      { name: "Burgundy", hex: "#84543D" },
      { name: "Olive", hex: "#606C38" },
      { name: "Light Beige", hex: "#EAD8C0" },
    ],
  },

  // Schedule / Timeline (Exact vertical format from reference image)
  timeline: [
    { time: "18:30", title: "Welcome" },
    { time: "19:30", title: "Reception" },
    { time: "20:00", title: "Ring Exchange" },
    { time: "21:00", title: "Dinner & Music" },
    { time: "22:30", title: "Cake & Photos" },
    { time: "23:30", title: "Party Celebration" },
  ],

  // Initial guestbook wishes
  initialWishes: [
    {
      id: "w-1",
      name: "Tarek & Yasmin",
      wishes: "Alf Mabrouk! Wishing you both a lifetime of happiness, peace, and love!",
      timestamp: "Today",
      likes: 14,
    },
    {
      id: "w-2",
      name: "Ahmed & Salma",
      wishes: "Congratulations Youssef & Menna! Can't wait to celebrate your special night!",
      timestamp: "Today",
      likes: 9,
    },
  ],
};
