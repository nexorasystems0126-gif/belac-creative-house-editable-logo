export const sampleImages = [
  "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85"
];

export const navItems = [
  { label: "Home", page: "home" },
  { label: "Photography", page: "photography" },
  { label: "Weddings", page: "weddings" },
  { label: "Studios", page: "studios" },
  { label: "Academy", page: "academy" },
  { label: "Book", page: "book" }
];

export const inquiryTypes = ["Book a Photoshoot", "Wedding Inquiry", "Reserve Studio", "Join Academy", "General Inquiry"];
export const budgetRanges = ["Select range", "Below ₦100,000", "₦100,000 - ₦250,000", "₦250,000 - ₦500,000", "₦500,000+"];

function makePhotos(prefix, titles) {
  return titles.map((title, index) => ({
    id: `${prefix}-${index + 1}`,
    title,
    image: sampleImages[index % sampleImages.length]
  }));
}

export const starterContent = {
  brand: {
    logo: {
      mode: "text",
      mark: "B",
      text: "Belac",
      subtext: "Creative House",
      image: "",
      imageFit: "contain",
      imageScale: 1,
      imagePositionX: 50,
      imagePositionY: 50,
      showSubtext: true
    },
    eyebrow: "Portraits · Weddings · Studio · Academy",
    heroTitle: "One House. Four Ways to Create Timeless Visuals.",
    heroCopy: "A premium creative house for portraits, weddings, studio experiences, and photography education.",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85"
  },
  pages: {
    photography: {
      label: "Belac Photography",
      title: "Portraits, editorials, beauty, and personal branding with presence.",
      copy: "A photography page built around visual impact: portraits, beauty, editorial, birthday, lifestyle, and brand imagery.",
      cta: "Book a Photoshoot",
      image: sampleImages[0],
      collection: "photography",
      children: ["portraits", "editorial", "personalBranding", "birthdays"]
    },
    weddings: {
      label: "Belac Weddings",
      title: "Wedding stories told through emotion, colour, detail, and timeless frames.",
      copy: "A dedicated wedding world for traditional weddings, white weddings, pre-weddings, engagements, and destination love stories.",
      cta: "Check Wedding Availability",
      image: sampleImages[1],
      collection: "weddings",
      children: ["traditionalWedding", "whiteWedding", "preWedding", "engagements"]
    },
    studios: {
      label: "Belac Studios",
      title: "A creative space for shoots, podcasts, content days, and brand production.",
      copy: "A practical but beautiful studio page for rental, podcast hosting, creator sessions, video production, and monthly access.",
      cta: "Reserve Studio",
      image: sampleImages[2],
      collection: "studios",
      children: ["studioRental", "podcast", "contentCreation", "productionSupport"]
    },
    academy: {
      label: "Belac Academy",
      title: "Learn photography through light, practice, discipline, and guided mentorship.",
      copy: "A course-funnel page for classes, lighting workshops, beginner programs, mentorship, and student growth.",
      cta: "Apply to Academy",
      image: sampleImages[3],
      collection: "academy",
      children: ["beginnerPhotography", "lightLab", "mentorship", "studentWork"]
    }
  },
  subpages: {
    portraits: { parent: "photography", label: "Portraits", title: "Portrait sessions shaped around personality, confidence, and clean direction.", copy: "A focused portrait gallery for beauty, lifestyle, studio, and outdoor portrait work.", cta: "Book Portrait Session", collection: "portraits", image: sampleImages[4] },
    editorial: { parent: "photography", label: "Editorial", title: "Editorial images with stronger styling, mood, and magazine-level presence.", copy: "A dedicated space for fashion, beauty, concept shoots, creative direction, and visual campaigns.", cta: "Plan Editorial Shoot", collection: "editorial", image: sampleImages[5] },
    personalBranding: { parent: "photography", label: "Personal Branding", title: "Brand portraits for people who want to look premium, trusted, and visible.", copy: "For founders, creatives, professionals, speakers, and personal brands that need powerful visuals.", cta: "Book Brand Session", collection: "personalBranding", image: sampleImages[6] },
    birthdays: { parent: "photography", label: "Birthdays", title: "Birthday sessions that feel polished, expressive, and memorable.", copy: "A gallery-led birthday experience for clients who want more than ordinary studio pictures.", cta: "Book Birthday Shoot", collection: "birthdays", image: sampleImages[7] },
    traditionalWedding: { parent: "weddings", label: "Traditional Weddings", title: "Culture, colour, family, and emotion documented with respect and beauty.", copy: "A photo splash page for traditional ceremonies, attire, details, family moments, and celebration energy.", cta: "Inquire for Traditional Wedding", collection: "traditionalWedding", image: sampleImages[1] },
    whiteWedding: { parent: "weddings", label: "White Weddings", title: "Ceremony, portraits, reception, and quiet moments captured with cinematic clarity.", copy: "A refined wedding gallery for bridal prep, vows, couple portraits, reception, and emotional moments.", cta: "Check Date", collection: "whiteWedding", image: sampleImages[8] },
    preWedding: { parent: "weddings", label: "Pre-Weddings", title: "Pre-wedding stories with romance, concept, styling, and visual intention.", copy: "For couples who want beautiful images before the wedding day: outdoor, studio, editorial, and destination concepts.", cta: "Plan Pre-Wedding Shoot", collection: "preWedding", image: sampleImages[5] },
    engagements: { parent: "weddings", label: "Engagements", title: "Engagement frames that feel intimate, intentional, and timeless.", copy: "A soft, emotional gallery for proposals, engagement shoots, and couple sessions.", cta: "Book Engagement Session", collection: "engagements", image: sampleImages[6] },
    studioRental: { parent: "studios", label: "Studio Rental", title: "A controlled creative space for portraits, content, brands, and production days.", copy: "Showcase studio corners, setups, lighting options, backdrops, and production possibilities.", cta: "Reserve Studio Time", collection: "studioRental", image: sampleImages[2] },
    podcast: { parent: "studios", label: "Podcast Studio", title: "A premium podcast and conversation setup for creators, founders, and brands.", copy: "A visual page for podcast room setups, recording moments, guests, audio/video options, and booking flow.", cta: "Book Podcast Session", collection: "podcast", image: sampleImages[8] },
    contentCreation: { parent: "studios", label: "Content Creation", title: "Content days for reels, portraits, campaigns, product shots, and social media assets.", copy: "A fast-moving gallery for creators and brands who need batches of polished visual content.", cta: "Plan Content Day", collection: "contentCreation", image: sampleImages[9] },
    productionSupport: { parent: "studios", label: "Production Support", title: "Production support for brands that need direction, crew, lighting, and execution.", copy: "A commercial page for teams that need more than space: planning, visual direction, and production help.", cta: "Request Production Support", collection: "productionSupport", image: sampleImages[0] },
    beginnerPhotography: { parent: "academy", label: "Beginner Photography", title: "Start from camera basics and build toward confident shooting.", copy: "A learning page for beginner students, class memories, practical assignments, and growth milestones.", cta: "Join Beginner Class", collection: "beginnerPhotography", image: sampleImages[3] },
    lightLab: { parent: "academy", label: "The Light Lab", title: "Understand light, contrast, mood, shape, and control through practical sessions.", copy: "A workshop page for lighting setups, behind-the-scenes, student practice, and before/after results.", cta: "Join The Light Lab", collection: "lightLab", image: sampleImages[9] },
    mentorship: { parent: "academy", label: "Mentorship", title: "Guided mentorship for photographers who want clarity, critique, and creative discipline.", copy: "A higher-value page for mentorship outcomes, student transformations, portfolio reviews, and business direction.", cta: "Apply for Mentorship", collection: "mentorship", image: sampleImages[6] },
    studentWork: { parent: "academy", label: "Student Work", title: "A living gallery of student progress, class results, and creative development.", copy: "Show student images, class exercises, lighting attempts, and wins from the academy community.", cta: "Explore Academy", collection: "studentWork", image: sampleImages[7] }
  },
  collections: {
    photography: makePhotos("photography", ["Clean Portrait", "Beauty Frame", "Brand Image", "Editorial Mood", "Lifestyle Session", "Studio Look", "Outdoor Portrait", "Premium Closeup", "Creative Detail"]),
    portraits: makePhotos("portraits", ["Soft Portrait", "Studio Confidence", "Beauty Detail", "Golden Hour", "Clean Headshot", "Lifestyle Frame", "Character Study", "Minimal Portrait", "Timeless Frame"]),
    editorial: makePhotos("editorial", ["Magazine Mood", "Fashion Frame", "Beauty Concept", "Styled Detail", "Campaign Energy", "Creative Direction", "Luxury Texture", "Cover Look", "Editorial Closeup"]),
    personalBranding: makePhotos("personalBranding", ["Founder Portrait", "Professional Frame", "Workspace Story", "Brand Confidence", "Clean Profile", "Authority Shot", "Lifestyle Brand", "Creator Image", "Premium Presence"]),
    birthdays: makePhotos("birthdays", ["Birthday Portrait", "Studio Glam", "Celebration Frame", "Soft Beauty", "Statement Look", "Birthday Detail", "Elegant Moment", "Portrait Mood", "Timeless Birthday"]),
    weddings: makePhotos("weddings", ["Wedding Story", "Couple Moment", "Bride Detail", "Ceremony Frame", "Reception Light", "Family Moment", "Love Frame", "Ring Detail", "Timeless Vow"]),
    traditionalWedding: makePhotos("traditionalWedding", ["Cultural Detail", "Family Blessing", "Traditional Look", "Celebration Frame", "Attire Detail", "Dance Moment", "Couple Tradition", "Colour Story", "Heritage Frame"]),
    whiteWedding: makePhotos("whiteWedding", ["Bridal Portrait", "Ceremony Moment", "Vow Frame", "Reception Glow", "Couple Portrait", "Dress Detail", "Aisle Story", "Elegant Kiss", "Timeless Wedding"]),
    preWedding: makePhotos("preWedding", ["Romantic Concept", "Outdoor Love", "Styled Couple", "Editorial Couple", "Soft Moment", "Destination Mood", "Pre-Wedding Detail", "Luxury Romance", "Love Story"]),
    engagements: makePhotos("engagements", ["Engagement Frame", "Proposal Detail", "Couple Session", "Soft Hands", "Intimate Look", "Outdoor Promise", "Warm Moment", "Engagement Story", "Love Detail"]),
    studios: makePhotos("studios", ["Studio Setup", "Creator Session", "Podcast Room", "Lighting Corner", "Production Day", "Backdrop Space", "Video Setup", "Studio Detail", "Creative Room"]),
    academy: makePhotos("academy", ["Class Session", "Student Practice", "Lighting Demo", "Camera Basics", "Mentor Moment", "Workshop Detail", "Student Frame", "Learning Room", "Creative Growth"])
  },
  events: [
    { id: 1, title: "The Light Lab", date: "Upcoming Class", type: "Academy", description: "A practical lighting class for photographers who want stronger control of mood, contrast, and shape.", image: sampleImages[9] },
    { id: 2, title: "Studio Creator Day", date: "Booking Open", type: "Studios", description: "A creator-focused studio day for portraits, reels, podcasts, and branded content production.", image: sampleImages[8] }
  ]
};

for (const key of Object.values(starterContent.subpages).map((p) => p.collection)) {
  if (!starterContent.collections[key]) {
    starterContent.collections[key] = makePhotos(key, ["Featured Frame", "Visual Story", "Detail Shot", "Client Moment", "Creative Angle", "Signature Look", "Emotional Frame", "Premium Scene", "Final Image"]);
  }
}
