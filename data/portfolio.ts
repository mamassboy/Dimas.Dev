export const contact = {
  email: "mailto:dimasaryaarjuna06@gmail.com",
  linkedin: "https://www.linkedin.com/in/dimas-arya-arjuna-8063732a3/",
  instagram: "https://www.instagram.com/dimasaryaarjunaa/",
  github: "https://github.com/mamassboy",
  research: "https://github.com/mamassboy/Mitigating-E-Commerce-Fraud-Losses-Cost-Sensitive-Explainable-XGBoost-Model",
  website: "https://dctechnologies.vercel.app/",
  mcdonalds: "https://clonemcd.vercel.app/",
  services: "https://lynk.id/dimasaryaarjuna",
} as const;

export const profile = {
  name: "Dimas Arya Arjuna",
  city: "Medan, Indonesia",
  timezone: "Asia/Jakarta",
  resume: null as `https://${string}` | null,
  introduction: "I'm Dimas Arya Arjuna, a developer based in Medan, Indonesia. I build digital products, explore machine learning, and share what I learn along the way.",
  biography: [
    "I'm Dimas Arya Arjuna, a final-year Informatics Engineering student at Universitas Mikroskil and the founder of DC Technologies.",
    "My journey in technology has taken me from helping students in the computer laboratory to developing web applications and exploring machine learning through academic research.",
    "Today, I'm building DC Technologies while continuing to improve my skills in software development and applied machine learning.",
  ],
  tools: ["Python", "JavaScript", "Node.js", "Express", "SQL", "Figma", "Scikit-learn", "XGBoost", "Git"],
};

export const sections = [
  ["home", "Home"], ["expertise", "Expertise"], ["projects", "Projects"],
  ["about", "About"], ["lab", "ML Lab"], ["experience", "Experience"], ["contact", "Contact"],
] as const;

export const expertise = [
  ["Web Development", "Node.js, Express, JavaScript, APIs and SQLite.", "leven-barber"],
  ["UI/UX Design", "Responsive interfaces and interactive prototypes in Figma.", "ngundang"],
  ["Machine Learning", "Python, Scikit-learn, XGBoost, SHAP, Random Forest and data preprocessing.", "fraud-detection"],
  ["Teaching", "Programming fundamentals and practical problem-solving in the lab.", "dc-technologies"],
] as const;

export interface Project {
  slug: string;
  title: string;
  status: string;
  category: string;
  alt: string;
  views?: { label: string; image: string; alt: string }[];
  overview: string;
  problem: string;
  role: string;
  process: string;
  stack: string[];
  result: string;
  learnings: string;
  actions: { label: string; target: keyof typeof contact }[];
}

export const projects: Project[] = [
  {
    slug: "mcdonalds-3d",
    title: "McDonald’s 3D",
    status: "Independent concept",
    category: "Web development / Interactive 3D",
    alt: "The Double Melt burger on the red homepage of a McDonald’s Indonesia menu concept.",
    views: [
      {
        label: "Assembled",
        image: "case-mcdonalds-3d",
        alt: "The Double Melt with two beef patties and melted cheese between sesame buns."
      },
      {
        label: "Layers",
        image: "case-mcdonalds-3d-layers",
        alt: "The same burger opened up to reveal the buns, sauce, lettuce, pickles, cheese and patties."
      }
    ],
    overview: "An interactive take on the McDonald’s Indonesia menu by DC Technologies. Rotate a Double Melt, pull it apart layer by layer and build a meal.",
    problem: "A photo hides most of what’s inside a burger. I wanted people to see every ingredient without leaving the menu.",
    role: "I built the 3D viewer, menu search and Racik Paket, the meal builder.",
    process: "Swipe up to separate the ingredients, down to put them back together or sideways to rotate the burger. The arrow keys work too.",
    stack: ["JavaScript", "Three.js", "WebGL 2", "glTF"],
    result: "Visitors can pair a Double Melt or Ayam Gulai with sides, add a Hot Apple Pie and copy their selection. The demo doesn’t place orders.",
    learnings: "I reused one WebGL canvas for the active product. When visitors prefer reduced motion, still images show the same ingredients in both views.",
    actions: [{ label: "Live demo", target: "mcdonalds" }]
  },
  {
    slug: "leven-barber",
    title: "Leven Barber",
    status: "In development",
    category: "Web design / Reservation system",
    alt: "A dark barbershop booking interface on a laptop and a phone.",
    overview: "A booking flow for a barbershop in Medan, with separate paths for in-store appointments and home visits.",
    problem: "A walk-in can take a slot while a customer is filling out the online form. A request needs a clear status until the team checks both schedules.",
    role: "I mapped the customer journey and designed the booking screens and the admin handoff.",
    process: "Customers choose a service, barber and time. The team checks availability, then shares the price and payment instructions over WhatsApp.",
    stack: [
      "Figma",
      "Prototyping",
      "WhatsApp"
    ],
    result: "The design keeps home-service pricing open until the team has reviewed the location. A confirmed booking can be printed.",
    learnings: "The critical distinction was between requesting a time and having the barber confirm it.",
    actions: [
      {
        label: "Booking flow in development. Ask me for a walkthrough.",
        target: "email"
      }
    ]
  },
  {
    slug: "dc-technologies",
    title: "DC Technologies",
    status: "Founder project",
    category: "Business / Digital agency",
    alt: "DC Technologies identity card on a ridged blue surface.",
    overview: "DC Technologies is the studio I’m building for websites, visual design and digital products.",
    problem: "Business owners often know what customers need to do on a website before they know which service to ask for.",
    role: "As founder and CEO, I shape the offer, design the web experience and talk to prospective clients.",
    process: "I organized the service page around concrete needs, from presenting a business online to taking reservations.",
    stack: [
      "Brand identity",
      "Figma",
      "Web design"
    ],
    result: "The service hub brings project examples and consultation links together in one place.",
    learnings: "A useful enquiry starts with the business problem. I give visitors a way to describe it in their own words.",
    actions: [
      {
        label: "Visit website",
        target: "website"
      },
      {
        label: "Explore services",
        target: "services"
      }
    ]
  },
  {
    slug: "ngundang",
    title: "Ngundang",
    status: "Product concept",
    category: "Digital product / Wedding invitation",
    alt: "A sample invitation for Alya and Ardi on silk beside white orchids.",
    overview: "A mobile-first wedding invitation concept for couples who want to tell their story online.",
    problem: "Guests need the ceremony time, venue and RSVP action quickly, even when the invitation has a strong visual theme.",
    role: "I designed the invitation cover, reading order and responsive layout.",
    process: "I paired a restrained type scale with floral photography and put event information before the longer story.",
    stack: [
      "Figma",
      "Mobile design",
      "Prototyping"
    ],
    result: "The concept pairs a personalized cover with a practical invitation layout. The names shown are sample content.",
    learnings: "Decorative type works best for the couple’s names. Details like addresses need simpler lettering.",
    actions: [
      {
        label: "Concept in progress. Ask me about the design.",
        target: "email"
      }
    ]
  },
  {
    slug: "fraud-detection",
    title: "Fraud Detection",
    status: "Thesis research",
    category: "Machine learning / Research",
    alt: "IEEE-CIS class distribution. 20,663 of 590,540 transactions are labeled as fraud (3.499%).",
    overview: "My thesis explores how XGBoost can identify fraudulent transactions in the IEEE-CIS dataset.",
    problem: "Only 20,663 of 590,540 transactions are labeled as fraud. Accuracy alone can hide how many of those cases a model misses.",
    role: "I prepared the transaction data, designed the comparison and investigated how to explain individual predictions.",
    process: "I split transactions by time, compared training with and without SMOTE, and used validation data to choose a threshold before testing.",
    stack: [
      "Python",
      "XGBoost",
      "SMOTE",
      "SHAP"
    ],
    result: "The dataset audit found a fraud rate of 3.499%. This figure describes the data. Model evaluation is a separate step.",
    learnings: "Sampling belongs in the training split. I use SHAP to examine which features influence a prediction.",
    actions: [
      {
        label: "View related research on GitHub",
        target: "research"
      }
    ]
  },
  {
    slug: "hotel-booking-prediction",
    title: "Hotel Booking Prediction",
    status: "Academic project",
    category: "Machine learning / Predictive analytics",
    alt: "Random Forest cancellation matrix at 0.35. 8,015 true negatives, 1,491 false positives, 771 false negatives and 2,833 true positives.",
    overview: "I compared Random Forest, ANN and LSTM models to identify hotel bookings that might be cancelled.",
    problem: "A hotel needs to prioritize follow-up calls without treating every flagged booking as a confirmed cancellation.",
    role: "I prepared the data, compared models on validation F1 and analyzed the errors on held-out bookings.",
    process: "I selected Random Forest at a 0.35 threshold using the validation set, then examined the test confusion matrix.",
    stack: [
      "Python",
      "Random Forest",
      "Scikit-learn"
    ],
    result: "Test F1 reached 71.47%. Random Forest identified 2,833 of 3,604 cancellations and missed 771.",
    learnings: "Of the bookings flagged for follow-up, 1,491 were kept. That makes the score useful for prioritizing a call, never for cancelling a reservation automatically.",
    actions: [
      {
        label: "Ask me for the evaluation report",
        target: "email"
      }
    ]
  }
];

interface Experiment {
  title: string;
  method: string;
  category: string;
  result: string;
  matrix?: number[][];
}

export const experiments: Experiment[] = [
  { title: "Online Transaction Fraud Detection", method: "XGBoost + SHAP", category: "Thesis",
    result: "IEEE-CIS contains 590,540 transactions. The 20,663 fraud labels represent 3.499% of the dataset." },
  { title: "Hotel Booking Cancellation Prediction", method: "Random Forest", category: "Prediction",
    result: "Random Forest reached a test F1 of 71.47% at a threshold of 0.35.",
    matrix: [[8015, 1491], [771, 2833]] },
  { title: "Nutritional Status Classification", method: "Multi-output model", category: "Classification", result: "Results pending" },
  { title: "CIFAR-10 Image Classification", method: "CNN", category: "Computer vision", result: "Results pending" },
  { title: "PCA Dimensionality Reduction", method: "PCA", category: "Data exploration",
    result: "In the Wine dataset, PC1 explains 36.20% of the variance and PC2 explains 19.21%. Together they account for 55.41%." },
];

export const journey = [
  ["Education", "Universitas Mikroskil", "Informatics Engineering", "I’m in my final year, researching how machine learning can help identify fraudulent transactions."],
  ["Experience", "Laboratory Assistant", "Universitas Mikroskil", "I helped students debug programs during practical sessions and explained the reasoning behind each fix."],
  ["Entrepreneurship", "Founder & CEO", "DC Technologies", "I work with businesses to plan and build websites, design interfaces and develop digital products."],
] as const;

export const number = (index: number) => String(index + 1).padStart(2, "0");
