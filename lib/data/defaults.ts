import type {
  BlogPost,
  BusinessSettings,
  FaqItem,
  GalleryProject,
  ProcessStep,
  ReviewItem,
  ServiceItem,
} from "@/lib/types";

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettings = {
  business_name: "DetailDaily",
  tagline: "Automotive Detailing & Advanced Valeting",
  city: "Telford",
  country: "United Kingdom",
  instagram_url: "https://www.instagram.com/detaildaily/",
  instagram_handle: "@detaildaily",
  // Editable placeholders — kept null until confirmed by owner in Admin Dashboard
  address_line: null,
  phone: null,
  email: null,
  opening_hours: null,
  google_maps_embed_url:
    "https://www.google.com/maps?q=Telford,+United+Kingdom&output=embed",
  google_directions_url:
    "https://www.google.com/maps/search/?api=1&query=Telford+United+Kingdom",
  // Verified Google rating observed on Detail Directory (Google Reviews for DetailDaily, Telford)
  google_rating: 5.0,
  google_review_count: 69,
  hero_headline: "PREMIUM CAR DETAILING. EVERY DETAIL MATTERS.",
  hero_description:
    "Professional automotive detailing and valeting in Telford. Exceptional attention to detail, quality finishes and dedicated vehicle care.",
  hero_highlights: [
    "Professional Detailing",
    "Attention to Every Detail",
    "Premium Vehicle Care",
  ],
  hero_image_url: "/images/hero-studio.jpg",
  about_headline: "PASSION FOR DETAIL. COMMITMENT TO QUALITY.",
  about_intro:
    "DetailDaily is an automotive detailing and advanced valeting studio based in Telford, United Kingdom, focused on careful vehicle preparation, surface refinement, and lasting presentation.",
  about_philosophy:
    "Every vehicle receives methodical, unhurried care. Rather than rushing through high-volume washes, we work with controlled lighting, safe wash techniques, and surface-appropriate products tailored to your vehicle's materials and condition.",
  about_approach:
    "From daily drivers to weekend performance vehicles, our process starts by assessing the paintwork, trim, wheels, and cabin before agreeing on the exact detailing scope with you.",
  about_image_url: "/images/about-studio.jpg",
};

export const DETAILING_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "ENQUIRE",
    description:
      "Submit your vehicle details, preferred service, and optional photographs through our quote request form.",
  },
  {
    step: "02",
    title: "DISCUSS",
    description:
      "We review your vehicle's condition and confirm the recommended detailing approach, schedule, and tailored quote.",
  },
  {
    step: "03",
    title: "DETAIL",
    description:
      "Your vehicle receives methodical, attentive detailing and care using safe, studio-grade techniques.",
  },
  {
    step: "04",
    title: "COLLECT",
    description:
      "Inspect the finished presentation upon handover alongside straightforward guidance to help maintain the finish.",
  },
];

/**
 * Initial service catalogue entries marked as editable/confirmable in Admin Dashboard.
 * No fabricated pricing, durations, or unverified brand certifications are included.
 */
export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "svc-exterior-detailing",
    slug: "exterior-detailing",
    name: "Exterior Detailing",
    short_description:
      "Thorough multi-stage exterior decontamination, safe wash processes, and surface refinement tailored to your paintwork.",
    full_description:
      "Our Exterior Detailing service focuses on safely removing road film, bonded contaminants, and surface grime while protecting delicate clearcoats, trim, wheels, and glass. Every stage is tailored after inspecting your vehicle's current paint condition.",
    included_items: [
      "Pre-wash snow foam and safe contact wash",
      "Deep wheel barrel, face, and arch cleaning",
      "Iron and tar surface decontamination",
      "Plush microfibre and filtered air drying",
      "Trim, tyre, and exterior glass finishing",
    ],
    ideal_for:
      "Vehicles requiring thorough exterior restoration, decontamination, and refined presentation.",
    image_url: "/images/service-exterior.jpg",
    image_alt: "Gloss black sports coupe undergoing studio exterior detailing",
    is_confirmed: true,
    display_order: 1,
  },
  {
    id: "svc-interior-detailing",
    slug: "interior-detailing",
    name: "Interior Detailing",
    short_description:
      "Deep cabin restoration covering upholstery, leather, carpets, vents, and touchpoints with non-greasy finishes.",
    full_description:
      "Designed to restore cleanliness and comfort throughout the cabin, Interior Detailing addresses embedded dust, fabric marks, leather surfaces, and intricate switchgear using safe, residue-free care.",
    included_items: [
      "Thorough vacuuming across seats, carpets, and boot",
      "Brush agitation of vents, stitching, and console crevices",
      "Material-safe leather or fabric cleansing",
      "Streak-free interior glass and display cleaning",
      "Natural matte dressing on interior trim",
    ],
    ideal_for:
      "Daily drivers and enthusiast vehicles needing a refreshed, hygienic cabin environment.",
    image_url: "/images/service-interior.jpg",
    image_alt: "Clean luxury automotive leather interior detailing",
    is_confirmed: true,
    display_order: 2,
  },
  {
    id: "svc-advanced-valeting",
    slug: "advanced-valeting",
    name: "Advanced Valeting",
    short_description:
      "Comprehensive inside-and-out valeting combining careful exterior presentation with detailed cabin refreshment.",
    full_description:
      "Advanced Valeting bridges routine cleaning and full studio detailing, delivering an elevated inside-and-out refresh with safe wash methods and meticulous attention to door shuts, wheels, and interior surfaces.",
    included_items: [
      "Safe exterior wash and wheel care",
      "Door shuts, boot lip, and fuel filler cleaning",
      "Full interior vacuum and surface wipe-down",
      "Protective exterior sealant application",
      "Crystal-clear interior and exterior glass finish",
    ],
    ideal_for:
      "Owners seeking consistent, high-standard presentation for both cabin and bodywork.",
    image_url: "/images/service-valeting.jpg",
    image_alt: "Dark metallic vehicle freshly valeted in studio lighting",
    is_confirmed: true,
    display_order: 3,
  },
  {
    id: "svc-ceramic-protection",
    slug: "ceramic-protection",
    name: "Ceramic Protection",
    short_description:
      "Durable surface protection engineered to enhance gloss, hydrophobic water behaviour, and ongoing wash safety.",
    full_description:
      "Following careful paint preparation, Ceramic Protection bonds a protective layer to paintwork, wheels, or trim to help resist environmental fallout and simplify regular maintenance.",
    included_items: [
      "Pre-coating paint inspection and preparation",
      "Panel wipe to ensure clean bonding surface",
      "Controlled studio application and curing",
      "Hydrophobic finish across treated panels",
      "Aftercare guidance for ongoing maintenance",
    ],
    ideal_for:
      "New vehicles or freshly prepared paintwork seeking lasting gloss and easier upkeep.",
    image_url: "/images/service-ceramic.jpg",
    image_alt: "Water beading on deep gloss black ceramic coated paintwork",
    is_confirmed: true,
    display_order: 4,
  },
  {
    id: "svc-maintenance-detailing",
    slug: "maintenance-detailing",
    name: "Maintenance Detailing",
    short_description:
      "Scheduled upkeep designed to preserve previously detailed finishes and keep protection performing at its best.",
    full_description:
      "Regular Maintenance Detailing prevents heavy contamination build-up and reduces the risk of wash-induced swirls, keeping both interior and exterior finishes crisp throughout the year.",
    included_items: [
      "Safe pH-neutral contact wash and wheel clean",
      "Hydrophobic topper to refresh existing protection",
      "Interior vacuum, dusting, and trim refresh",
      "Glass polishing inside and out",
    ],
    ideal_for:
      "Previously detailed vehicles kept on a regular care schedule.",
    image_url: "/images/service-maintenance.jpg",
    image_alt: "Vehicle under studio LED inspection lights during maintenance care",
    is_confirmed: true,
    display_order: 5,
  },
  {
    id: "svc-vehicle-preparation",
    slug: "vehicle-preparation",
    name: "Vehicle Preparation",
    short_description:
      "Focused presentation for new deliveries, private sales, or special occasions where first impressions matter.",
    full_description:
      "Whether preparing a vehicle for collection, handover, sale photography, or an event, Vehicle Preparation elevates overall presentation across bodywork, wheels, glass, and cabin.",
    included_items: [
      "Detailed exterior wash and gloss enhancement",
      "Wheel, caliper, and arch presentation",
      "Cabin deep tidy and leather/fabric refresh",
      "Final studio inspection under directional lighting",
    ],
    ideal_for:
      "Pre-sale preparation, new vehicle handover, or show readiness.",
    image_url: "/images/service-preparation.jpg",
    image_alt: "Finished sports car prepared under studio lighting",
    is_confirmed: true,
    display_order: 6,
  },
];

/**
 * Initial portfolio gallery slots structured for the asymmetric 5-photo showcase.
 * Replace image files in /public/images/ or manage directly via /admin/gallery
 * with genuine DetailDaily Instagram project photos.
 */
export const DEFAULT_GALLERY: GalleryProject[] = [
  {
    id: "gal-1",
    title: "Studio Paintwork & Protection Detail",
    vehicle_name: "Performance Coupe — Studio Finish",
    category: "Performance Cars",
    description:
      "Full exterior decontamination, gloss enhancement, and studio inspection under directional LED lighting.",
    image_url: "/images/gallery-featured.jpg",
    image_alt: "Performance car detailed inside dark studio with vertical LED lights",
    is_featured: true,
    featured_slot: 1,
    is_published: true,
    display_order: 1,
  },
  {
    id: "gal-2",
    title: "Luxury SUV Exterior & Wheel Care",
    vehicle_name: "Luxury SUV — Exterior Detail",
    category: "Luxury Vehicles",
    description:
      "Deep wheel, trim, and deep-gloss bodywork presentation.",
    image_url: "/images/gallery-2.jpg",
    image_alt: "Black luxury SUV with deep mirror-gloss paintwork",
    is_featured: true,
    featured_slot: 2,
    is_published: true,
    display_order: 2,
  },
  {
    id: "gal-3",
    title: "Modern EV Preparation",
    vehicle_name: "Electric Crossover — Protection",
    category: "Everyday Vehicles",
    description:
      "Safe exterior wash, decontamination, and protective sealant finish.",
    image_url: "/images/gallery-3.jpg",
    image_alt: "Deep metallic crossover parked outside detailing studio",
    is_featured: true,
    featured_slot: 3,
    is_published: true,
    display_order: 3,
  },
  {
    id: "gal-4",
    title: "Classic Sports Paint Refinement",
    vehicle_name: "Sports Coupe — Gloss Enhancement",
    category: "Sports Cars",
    description:
      "Careful single-stage clarity restoration and wheel detailing.",
    image_url: "/images/gallery-4.jpg",
    image_alt: "Burgundy classic sports coupe with high-gloss finish",
    is_featured: true,
    featured_slot: 4,
    is_published: true,
    display_order: 4,
  },
  {
    id: "gal-5",
    title: "Interior & Cabin Presentation",
    vehicle_name: "Grand Tourer — Full Detail",
    category: "Sports Cars",
    description:
      "Comprehensive interior leather conditioning and exterior studio finish.",
    image_url: "/images/gallery-5.jpg",
    image_alt: "Detailed luxury leather and Alcantara grand tourer interior cabin",
    is_featured: true,
    featured_slot: 5,
    is_published: true,
    display_order: 5,
  },
];

/**
 * Draft FAQ template items — owners can edit, approve, or toggle visibility in Admin.
 */
export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is automotive detailing?",
    answer:
      "Automotive detailing is a methodical, surface-by-surface cleaning, refinement, and protection process for both the exterior and interior of a vehicle, going far beyond a standard car wash.",
    is_approved: true,
    display_order: 1,
  },
  {
    id: "faq-2",
    question: "Which detailing services are available?",
    answer:
      "Services can be tailored around exterior detailing, interior detailing, advanced valeting, ceramic protection, maintenance care, and vehicle preparation. Submit a quote request so we can confirm the best option for your vehicle.",
    is_approved: true,
    display_order: 2,
  },
  {
    id: "faq-3",
    question: "How long does detailing take?",
    answer:
      "Timeframes depend on the vehicle size, current condition, and chosen service scope. Once we review your enquiry and vehicle photos, we will provide an accurate time estimate before booking.",
    is_approved: true,
    display_order: 3,
  },
  {
    id: "faq-4",
    question: "Do I need to book in advance?",
    answer:
      "Yes, DetailDaily operates by appointment so every vehicle receives dedicated time and focus. You can submit your preferred dates through our Request a Quote page.",
    is_approved: true,
    display_order: 4,
  },
  {
    id: "faq-5",
    question: "How can I request a quote?",
    answer:
      "Use our Request a Quote form to share your vehicle details, desired service, optional photos, and preferred dates. We review each request individually and reply directly.",
    is_approved: true,
    display_order: 5,
  },
  {
    id: "faq-6",
    question: "What vehicles can be detailed?",
    answer:
      "We care for a wide range of vehicles including everyday cars, SUVs, luxury saloons, and sports or performance vehicles.",
    is_approved: true,
    display_order: 6,
  },
  {
    id: "faq-7",
    question: "How do I maintain my vehicle after detailing?",
    answer:
      "At handover we share straightforward wash and care tips—such as using pH-neutral shampoos, clean wash mitts, and plush drying towels—to preserve your finish between visits.",
    is_approved: true,
    display_order: 7,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "benefits-of-professional-automotive-detailing",
    title: "The Benefits of Professional Automotive Detailing",
    excerpt:
      "Why methodical detailing preserves paint clarity, interior materials, and long-term vehicle presentation far better than automated washes.",
    content: `Routine car washes often rely on harsh chemicals or abrasive brushes that gradually dull clearcoats and leave behind microscopic swirl marks.\n\nProfessional detailing takes a measured approach: safe pre-washing loosens grit before contact, dedicated tools protect sensitive trim and wheels, and interior materials are cleaned with residue-free formulations.\n\n### Preserving Paintwork & Trim\nRegular decontamination removes iron fallout and road tar that standard washing misses. Keeping surfaces clean and protected helps maintain deep gloss and simplifies future upkeep.\n\n### Protecting Cabin Materials\nLeather, Alcantara, piano black trim, and woven fabrics all require tailored care. Gentle agitation and balanced conditioning prevent premature wear and keep the driving environment fresh.`,
    category: "Detailing Advice",
    featured_image_url: "/images/service-exterior.jpg",
    featured_image_alt: "Detailed black vehicle paintwork under studio lighting",
    seo_title: "Benefits of Professional Automotive Detailing | DetailDaily Telford",
    seo_description:
      "Discover how professional automotive detailing protects paintwork, cabin materials, and long-term vehicle presentation in Telford.",
    is_published: true,
    published_at: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "blog-2",
    slug: "how-to-care-for-vehicle-paintwork-between-details",
    title: "How to Care for Vehicle Paintwork Between Details",
    excerpt:
      "Simple habits—from safe pre-rinsing to microfibre drying—that minimise swirl marks and preserve gloss.",
    content: `Most paintwork defects happen during routine washing rather than on the road. Adopting a few disciplined habits makes a noticeable difference.\n\n### 1. Pre-Rinse Thoroughly\nAlways rinse loose grit from panels, sills, and wheel arches before touching the paint with a wash mitt.\n\n### 2. Separate Wheel and Body Tools\nBrake dust and road grit trapped in wheel buckets should never cross over onto painted bodywork.\n\n### 3. Dry Without Dragging\nUse a clean, plush microfibre drying towel or filtered air rather than old chamois leathers, patting or gliding gently across the surface.`,
    category: "Paintwork Care",
    featured_image_url: "/images/service-ceramic.jpg",
    featured_image_alt: "Clean water beading across gloss automotive paint",
    seo_title: "Vehicle Paintwork Care Guide | DetailDaily Telford",
    seo_description:
      "Learn practical ways to protect your vehicle's paintwork and avoid swirl marks between detailing appointments.",
    is_published: true,
    published_at: "2026-02-02T10:00:00.000Z",
  },
  {
    id: "blog-3",
    slug: "understanding-ceramic-protection-for-daily-drivers",
    title: "Understanding Ceramic Protection for Daily Drivers",
    excerpt:
      "What ceramic surface protection actually does, how it supports easier cleaning, and why surface preparation matters most.",
    content: `Ceramic protection has become one of the most talked-about automotive treatments—yet its performance depends heavily on how the surface is prepared beforehand.\n\n### Preparation Comes First\nBefore any protective layer is applied, paintwork must be thoroughly decontaminated and inspected under studio lighting so the surface is clean and ready to bond.\n\n### Hydrophobic Behaviour & Upkeep\nOnce cured, protected panels repel water and road grime more effectively, meaning dirt releases more easily during safe maintenance washes.`,
    category: "Protection",
    featured_image_url: "/images/gallery-featured.jpg",
    featured_image_alt: "Studio-protected performance vehicle under LED lighting",
    seo_title: "Understanding Ceramic Protection | DetailDaily Telford",
    seo_description:
      "An honest overview of ceramic surface protection, preparation, and maintenance for daily drivers and enthusiasts.",
    is_published: true,
    published_at: "2026-02-20T10:00:00.000Z",
  },
];

/**
 * Verified real Google Reviews for DetailDaily (Telford), sourced from Detail Directory
 * public listing (https://detaildirectory.co.uk/listing/detaildaily-valeting-detailing).
 */
export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: "rev-ion-combei",
    author_name: "Ion Mihai Combei",
    author_initial: "I",
    avatar_url: null,
    rating: 5,
    review_text:
      "Took my car to Detail Daily in Telford and honestly the results were unreal. The attention to detail is on another level – the car looked better than when I expected !Every inch was properly cleaned and finished to a high standard, inside and out. You can tell they actually care about their work, not just rushing cars through. Paint was shining, interior spotless, and even the small details most places miss were done properly. Professional service, friendly team, and definitely worth the money. I’ll 100% be coming back and recommending them to anyone who wants their car looking perfect.",
    review_date_label: "7 months ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2026-05-01T10:00:00.000Z",
  },
  {
    id: "rev-james-pilling",
    author_name: "James Pilling",
    author_initial: "J",
    avatar_url: null,
    rating: 5,
    review_text:
      "I recently took my wife’s Ford C-MAX to Detail Daily, and I couldn’t be happier with the results. Chad was absolutely brilliant from start to finish. His communication was spot on, and he maintained a high level of professionalism throughout the entire process. It’s clear that he is incredibly passionate about what he does, and it really shows in the final result. The quality of work was truly second to none—the car looks better than the day we bought it! If you’re looking for someone who takes genuine pride in their craft, I cannot recommend Chad and the team enough. We will definitely be back again!",
    review_date_label: "8 months ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2026-04-01T10:00:00.000Z",
  },
  {
    id: "rev-mel-bailey",
    author_name: "Mel Bailey",
    author_initial: "M",
    avatar_url: null,
    rating: 5,
    review_text:
      "100% recommended! I wouldn't trust anyone else with my car, professional, detail orientated service. Best in Shropshire, no doubt about it!",
    review_date_label: "9 months ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2026-03-15T10:00:00.000Z",
  },
  {
    id: "rev-felicity-hale",
    author_name: "Felicity Hale",
    author_initial: "F",
    avatar_url: null,
    rating: 5,
    review_text:
      "Took my Mercedes A Class to Chad to detail and spruce my car up ready to sell it and he did an amazing job, he made my 10 year old car look brand new! The paintwork came up incredibly shiny and the inside was beautifully cleaned and smelt amazing and the mats were like new! Highly recommend Chad he even kindly took photos for me once the car was finished so that I could list the car for sale! Excellent service will definitely be going back!",
    review_date_label: "9 months ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2026-03-01T10:00:00.000Z",
  },
  {
    id: "rev-emilymay",
    author_name: "EmilyMay",
    author_initial: "E",
    avatar_url: null,
    rating: 5,
    review_text:
      "My Car looks amazing. Had some pretty bad stains on the seats and the exterior needed a lot of love (more than I originally thought), and it now looks so clean!!. Really friendly and a lovely guy. Would deffo recommend!",
    review_date_label: "10 months ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2026-02-01T10:00:00.000Z",
  },
  {
    id: "rev-simeon-penchev",
    author_name: "Simeon Penchev",
    author_initial: "S",
    avatar_url: null,
    rating: 5,
    review_text:
      "Incredible service, I left my car dirty, I got a brand new car. Thank you for your patience and quality service. We will see you again. I recommend the guy, he knows his job.",
    review_date_label: "1 year ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2025-12-01T10:00:00.000Z",
  },
  {
    id: "rev-jon-wade",
    author_name: "jon wade",
    author_initial: "J",
    avatar_url: null,
    rating: 5,
    review_text:
      "Bloody car! Metallic black E class estate which I recently moved house and dogs with. The interior was grim and covered in Husky hair and the outside was a dull mud grey colour. I was so fed up with it that I thought I would get it cleaned ready to sell it, I asked the barman at my local, the window cleaner, my friends son and random taxi drivers(pub nights) where they recommended, weirdly they all told me to go and see Chad at Detaildaily, so I went to see him, I wasn’t expecting much just enough to sell the thing, boy was I mistaken. Firstly Chad is a top bloke on the top of his game, he keeps you up to speed with his progress and points out issues he finds with solutions and options. The passion he feels for his work is reflected in the results he produces. I have remembered why I loved my car and am no longer selling it. Well done Chad, let’s see what you can do with my wife’s Mini JCW",
    review_date_label: "1 year ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2025-11-15T10:00:00.000Z",
  },
  {
    id: "rev-dale-downes",
    author_name: "dale downes",
    author_initial: "D",
    avatar_url: null,
    rating: 5,
    review_text:
      "Chad did an amazing job with my company car that was passed on to me for another employee!! It turned up looking like a skip inside with a funky smell to match!! No it as close to showroom fresh as a 18 month old car could be Many thanks Chad",
    review_date_label: "1 year ago",
    source: "Google",
    is_verified: true,
    is_published: true,
    thumbnail_urls: [],
    created_at: "2025-11-01T10:00:00.000Z",
  },
];
