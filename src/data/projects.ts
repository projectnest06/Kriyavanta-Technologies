type Preview = { src: string; alt: string; width: number; height: number; caption: string };

type Project = {
  slug: string;
  name: string;
  category: string;
  type: string;
  status: string;
  summary: string;
  overview: string;
  challenges: readonly string[];
  solution: string;
  features: readonly string[];
  value: string;
  stack: readonly string[];
  url: string;
  linkLabel: string;
  preview?: Preview;
};

export const projects: readonly Project[] = [
  {
    slug: "ptj-travels", name: "PTJ Travels", category: "Transport & Fleet Management",
    type: "Freelance client project", status: "Live · Ongoing development",
    summary: "Trip bookings, dispatch and fleet finances in one mobile workspace for a Bengaluru cab business.",
    overview: "A mobile-first business management app for a Bengaluru cab-attaching business. It brings trip bookings, nearby pickups and fleet finances together in one place.",
    challenges: ["Bookings arrived as unstructured WhatsApp and Telegram messages.", "Trip and income tracking depended on manual records.", "Nearby pickups were difficult to find quickly.", "Vendor payments and operating expenses were hard to reconcile."],
    solution: "The app turns booking messages into structured trip records. It ranks Telegram pickup opportunities by road distance, gives the operator a quick way to dispatch drivers, and links trips to the fleet’s income and expenses.",
    features: ["AI-assisted WhatsApp and Telegram booking extraction using deterministic rules and Gemini", "Live trip discovery from Telegram booking messages", "Nearest pickup ranking by road distance", "Google Maps and Plus Code integration", "One-tap WhatsApp driver dispatch", "Vehicle and fleet management", "Trip revenue and expense tracking", "Vendor payment ledger", "Profit and loss analytics", "Mobile-first progressive web app"],
    value: "The operator can enter fewer trip details by hand, see which pickups are nearby and review income and expenses alongside the work that generated them.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase PostgreSQL", "Python", "Telethon", "Google Gemini", "OSRM", "Geocoding APIs"],
    url: "https://cabattaching.vercel.app/", linkLabel: "Visit live application",
    preview: {
      src: "/projects/ptj-travels/booking-import.webp", width: 1040, height: 650,
      alt: "PTJ Travels booking import dialog with an empty message field and a Classify and Preview button",
      caption: "PTJ Travels · Booking import",
    },
  },
  {
    slug: "projectnest", name: "ProjectNest", category: "E-commerce & Digital Service Delivery",
    type: "Founder-owned product", status: "Live",
    summary: "A digital marketplace with customer portals, quotations, payment verification and order tracking.",
    overview: "A digital marketplace and custom software service platform for discovering products, requesting quotes, verifying payments and tracking deliverables. Its academic offerings are learning resources and development support.",
    challenges: ["Customers need to browse, ask questions and request custom work in one place.", "Deposits, payment references and order milestones need a shared record.", "Deliverables and revision requests need to stay attached to the right order."],
    solution: "ProjectNest connects a public storefront to customer and administrator portals. Customers submit requirements, follow quotations and orders, and manage deliverables. Administrators can verify payments and update milestones in the same workflow.",
    features: ["Catalog of 36 projects across 7 categories with server-side pagination", "Customer dashboard and role-protected administrator portal", "Flexible package pricing, deposits and partial payments", "UTR payment verification", "Custom requirement submission and structured quotations", "Order and milestone tracking", "Digital deliverable and revision request management", "Google OAuth, OTP verification and transactional emails"],
    value: "Customers can follow their order from quotation to delivery, while the operator can manage payments, milestones and revisions in the same system.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "Python", "SQLAlchemy", "PostgreSQL", "Supabase", "Vercel", "Render", "Cloudflare"],
    url: "https://projectnest06.dpdns.org", linkLabel: "Visit live storefront",
    preview: {
      src: "/projects/projectnest/catalog.webp", width: 1120, height: 770,
      alt: "ProjectNest catalog with a search field, category filters and project listings",
      caption: "ProjectNest · Public catalog",
    },
  },
  {
    slug: "client-dashboard", name: "Real-Time Client Project Dashboard", category: "Business Workflow Management",
    type: "Technical showcase", status: "Public repository",
    summary: "A project workspace for task assignments, live updates and deadline monitoring.",
    overview: "A technical showcase for managing projects, assigning tasks and following deadlines in a shared real-time workspace.",
    challenges: ["Project updates often get scattered across tools.", "Team members need easy access to deadlines and assignments.", "Different roles need different permissions."],
    solution: "A shared project workspace combines role-based access with live activity updates, notifications and background checks for overdue tasks.",
    features: ["Role-based access control and authentication", "Project and task management", "Real-time activity feeds", "In-app notifications", "Deadline monitoring", "Background task scheduling"],
    value: "The showcase demonstrates how a team can see who owns each task, track changes as they happen and spot overdue work.",
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Socket.IO"],
    url: "https://github.com/Darshan2551/REAL-TIME-CLIENT-PROJECT-DASHBOARD", linkLabel: "View GitHub repository",
    preview: {
      src: "/projects/client-dashboard/sign-in.webp", width: 1040, height: 650,
      alt: "The project dashboard’s sign-in screen with empty email and password fields",
      caption: "Real-Time Client Project Dashboard · Sign-in screen",
    },
  },
];
