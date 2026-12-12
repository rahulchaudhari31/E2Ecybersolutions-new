// Editable company facts for the E2E Cyber Solutions assistant.
// Every fact below comes from the existing website content (src/data/site.js,
// src/data/services.js and the About / Contact pages). Anything the website
// does not state is marked as a clear placeholder. Keep prices, guarantees and
// client claims out of this file unless they are published on the site.

export const company = {
  name: "E2E Cyber Solutions",
  legalName: "E2E Cyber Solutions",
  parentBrand: "e2e World",
  tagline: "Creative Chaos - Disruptive Ideas & Strategic Execution",
  description:
    "E2E Cyber Solutions is an integrated web development, digital marketing and creative agency with digital at its core. It is the digital wing of e2e World and the missing link between a business and its audience.",

  about: [
    "E2E Cyber Solutions is an integrated web development, marketing and creative agency with digital at its core.",
    "The team of developers, designers, strategists and creatives work as one joined-up agency, so the idea, the build and the marketing pull in the same direction.",
    "The website states that the agency has 1000+ clients to its credit and over 10 years of experience in digital, working from start-ups to popular local brands in the Midlands.",
    "Services are grouped into three disciplines: Design & Development, Digital Marketing, and Creative.",
  ],

  location: "Birmingham, United Kingdom",
  phone: "0121 271 0369",
  phoneHref: "tel:01212710369",
  email: "info@e2ecybersolutions.com",
  emailHref: "mailto:info@e2ecybersolutions.com",
  address: {
    line1: "1204b Stratford Road",
    city: "Birmingham",
    postcode: "B28 8HN",
    country: "United Kingdom",
  },

  // The website does not publish opening hours. Placeholder until confirmed.
  hours:
    "Opening hours are not listed on the website. Please call or email to confirm availability.",

  services: [
    {
      group: "Design & Development",
      items: [
        "Web Development - brochure, CMS, static and ecommerce websites that are fast, secure and reliable.",
        "Web Design - responsive, user-friendly, brand-led design.",
        "Mobile App Design & Development - native iOS, Android and hybrid apps.",
        "Ecommerce Websites - online stores built to convert, with payment gateway integration.",
        "Content Management Systems - custom CMS builds that make a website easy to run.",
        "WordPress Websites - custom themes, WooCommerce and ongoing care.",
        "Website Management - updates, security, backups, monitoring and ongoing technical support.",
      ],
    },
    {
      group: "Digital Marketing",
      items: [
        "Digital Marketing - strategy, SEO, PPC, social, email, analytics and content.",
        "Digital Strategy - brand positioning, roadmaps, audience insight and measurable plans.",
        "SEO - technical SEO, keyword strategy, content optimisation and local search.",
        "Analytics & Growth Marketing - attribution, dashboards, conversion optimisation and measurable growth.",
        "PPC Management - paid search, display, social, retargeting and affiliate campaigns.",
        "Social Media Marketing - strategy, content, community management and paid social.",
        "Email Marketing - bespoke campaigns, automations and templates.",
      ],
    },
    {
      group: "Creative",
      items: [
        "Creative - brand campaigns, content, graphic design and video with strategic intent.",
        "Branding & Communication Strategy - identity, guidelines, messaging and positioning.",
        "Content Writing - website copy, blogs, newsletters, social and SEO content.",
        "Graphic Design - brand collateral, social graphics, print, packaging and campaign visuals.",
        "Video Production - brand films, social video, motion graphics and product explainers.",
      ],
    },
  ],

  notes: [
    "The website invites visitors to get in touch for a free digital marketing review of their business.",
    "No prices, packages or guarantees are published on the website. Never quote a price or promise a result; instead, offer to connect the visitor with the team for a free quote.",
    "For a quote or call back, ask for the visitor's name, phone number and requirement one at a time.",
    "Contact details: phone 0121 271 0369, email info@e2ecybersolutions.com, address 1204b Stratford Road, Birmingham, B28 8HN, United Kingdom.",
    "The website also links social channels (LinkedIn, Instagram, Facebook, YouTube).",
  ],
};

export default company;
