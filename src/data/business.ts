export const business = {
  name: "Kriyavanta Technologies",
  founder: "Darshan T.",
  role: "Founder & Software Developer",
  tagline: "Simplify. Automate. Transform.",
  city: "Tumakuru",
  region: "Karnataka",
  location: "Tumakuru, Karnataka, India",
  email: "kriyavantatech@gmail.com",
  phone: "+91 76761 71065",
  phoneHref: "tel:+917676171065",
  whatsapp: "https://wa.me/917676171065",
  github: "https://github.com/Darshan2551",
  linkedin: "https://linkedin.com/in/darshan2551",
  description: "Kriyavanta Technologies builds custom websites, business management software and intelligent automation solutions that help businesses simplify their everyday operations.",
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const process = [
  ["Understand your business", "We talk through how you work today and where software would help."],
  ["Plan the right solution", "We agree on the scope, priorities, timeline and pricing before development begins."],
  ["Design and develop", "You review the layout and working software as it takes shape."],
  ["Test and launch", "We check core workflows on the devices you use and prepare the software for launch."],
  ["Maintain and improve", "After launch, we can keep the software updated and plan improvements as your needs change."],
] as const;

export const advantages = [
  "Direct communication with the developer",
  "Software tailored to your business",
  "Transparent project scope and pricing",
  "Modern, maintainable technology",
  "Mobile-friendly applications",
  "Ongoing technical support",
] as const;
