import type { FaqItem } from "@/lib/types";

export const PARTNERS_COPY_EN = {
  seo: {
    title: "Wonka AI Partner Program · Offer sovereign AI to your clients | Wonka AI",
    description:
      "Become a Wonka AI partner and offer your clients a sovereign, controlled AI workspace built in Belgium, with commission on every client, training and a partner portal.",
  },
  hero: {
    title: "Become a solutions partner.",
    subtitle:
      "Become a Wonka AI solutions partner and bring a controlled AI workspace to your clients.",
    primaryCta: "Become a partner",
    secondaryCta: "Partner Event at our office · 17 December",
  },
  whyPartner: {
    heading: "Why partner with Wonka AI?",
    tourButton: "Watch the product tour",
    rows: [
      {
        number: "01",
        title: "AI your clients can trust with their data",
        body: "Wonka Workspace is built in Belgium and hosted in Europe, with ISO 27001, GDPR and NIS 2 in place, so you can bring AI to regulated sectors and larger companies without the usual discussion about where their data goes.",
      },
      {
        number: "02",
        title: "Agents that work on your clients' systems",
        body: "With our own Odoo connector and 120+ others, your team builds agents that read and act on a client's ERP, CRM and documents, which turns AI from a chat window into part of the projects you deliver.",
      },
      {
        number: "03",
        title: "A new revenue line next to your projects",
        body: "You earn 15 to 25% commission on every licence your clients take, depending on the plan, and Founding Partners never pay a partnership fee.",
      },
      {
        number: "04",
        title: "Everything you need to sell it",
        body: "Online training and certification, a partner portal with sales material and a place on our partner page.",
      },
    ],
  },
  partnerEvent: {
    title: "Partner Event",
    text: "Thursday 17 December at our Diegem office: a focused afternoon with fellow integrators, a short master class, a live demo of AI agents on Odoo and drinks with the Wonka AI team.",
    button: "Request your seat",
  },
  partnerEventModal: {
    title: "Partner Event",
    dateLine: "Thursday 17 December 2026 · our office in Diegem",
    description:
      "A focused afternoon at our office for integrators who want to see AI agents on Odoo in practice: a short master class, a live demo and the Wonka AI Partner Program, then drinks with the team. We keep the group small so there is time to talk and ask questions.",
    mapsLabel: "Open in Google Maps",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=(re)space+Airport,+De+Kleetlaan+2,+1831+Diegem",
    registerButton: "Request your seat",
    seeDetailsLabel: "See details",
    deadlineNote:
      "Register before Monday 14 December. We host a limited group at our office and confirm every registration personally.",
    closeAriaLabel: "Close",
    details: [
      {
        id: "date",
        label: "Date",
        value: "Thursday 17 December 2026",
      },
      {
        id: "time",
        label: "Time",
        value:
          "Doors at 14:30, programme from 15:00 to 16:00, drinks until 17:00",
      },
      {
        id: "location",
        label: "Location",
        value: "Wonka AI office, (re)space Airport, De Kleetlaan 2, 1831 Diegem",
        showMapsLink: true,
      },
      {
        id: "getting-there",
        label: "Getting there",
        value:
          "Parking on site, and Diegem station is a five-minute walk",
      },
      {
        id: "language",
        label: "Language",
        value: "English",
      },
      {
        id: "food",
        label: "Drinks",
        value: "After the programme, with the Wonka AI team",
      },
    ],
  },
  whoCan: {
    heading: "Who can become a partner?",
    odoo: {
      title: "Odoo integrators",
      body: "Wonka Workspace works on a client's Odoo through our own Odoo connector, so your consultants can build agents for quotes, purchase follow-up or weekly sales reports from the first project, right next to your Odoo implementations.",
    },
    it: {
      title: "IT and ERP partners",
      body: "Not working with Odoo? You are just as welcome, because Wonka Workspace has 120+ connectors, from SharePoint, Teams and Outlook to Salesforce and other ERPs, so you can offer the same AI to clients on any stack.",
      linkLabel: "Browse all connectors",
      href: "/connectors",
      moreLabel: "and more",
    },
    currentPartners: {
      heading: "Our current partners",
      logos: [
        {
          name: "Accomodata",
          src: "/images/partners/accomodata.png",
          width: 200,
          height: 40,
          href: "https://www.accomodata.be/",
        },
        {
          name: "Odovia",
          src: "/images/partners/odovia.png",
          width: 220,
          height: 48,
          href: "https://www.odovia.com/en",
        },
      ],
    },
  },
  whatYouGet: {
    heading: "What you get as a partner.",
    cards: [
      {
        id: "training",
        title: "Online training and certification",
        body: "Learn the platform, connecting Odoo and other systems, and our implementation method at your own pace, and get your team certified with one working agent.",
        variant: "large-visual" as const,
      },
      {
        id: "portal",
        title: "Access to the partner portal",
        body: "Training, sales material and your registered client opportunities, together in one place.",
        variant: "small" as const,
      },
      {
        id: "commission",
        stat: "15 to 25%",
        title: "Commission on every client",
        body: "Earn 15 to 25% commission on the licences of every client you bring, depending on the plan they choose.",
        variant: "large-stat" as const,
      },
      {
        id: "listing",
        title: "A place on our partner page",
        body: "Certified partners are listed on wonka-ai.com, where companies looking for an implementation partner can find you.",
        variant: "small" as const,
      },
      {
        id: "services",
        stat: "100%",
        title: "Of the services you sell, you keep",
        body: "Implementation, configuration and support on Wonka Workspace stay entirely yours. Wonka AI earns on product licences only; you price and invoice the work you deliver to your clients based on your rate.",
        variant: "large-stat" as const,
        wide: true,
      },
    ],
  },
  founding: {
    heading: "Join as a Founding Partner.",
    body: "The first 100 partners join as Founding Partners and never pay a partnership fee.",
    button: "Become a partner",
  },
  howItWorks: {
    heading: "How it works.",
    bookMeetingLabel: "Book a meeting",
    steps: [
      {
        title: "Book a call",
        body: "A 30-minute meeting to get to know each other and see if we are a good fit.",
      },
      {
        title: "Sign",
        body: "The partner agreement and your team's licences.",
      },
      {
        title: "Get certified",
        body: "Online training and a short demo of your first agent.",
      },
      {
        title: "First client",
        body: "You deliver your first Wonka Workspace project, with the partner portal and our training behind you.",
      },
      {
        title: "Get listed",
        body: "Your company on the Wonka AI partner page.",
      },
    ],
  },
  faq: {
    heading: "Questions from partners.",
    items: [
      {
        question: "Who can become a partner?",
        answer:
          "Odoo integrators, IT partners, ERP integrators and consultancies that implement software for their clients and want to add AI to what they offer.",
      },
      {
        question: "What does it cost to become a partner?",
        answer:
          "The first 100 partners join as Founding Partners and never pay a partnership fee. Your team does work in Wonka Workspace itself with at least two licences, and we go through the conditions in the first call.",
      },
      {
        question: "How does the commission work?",
        answer:
          "You earn 15 to 25% commission on the licences of every client you bring, depending on the plan they choose. The full terms are in the partner agreement we go through together.",
      },
      {
        question: "Do you take commission on the services we offer?",
        answer: "No.",
      },
      {
        question: "How does my team get certified?",
        answer:
          "One consultant completes the online training and then shows us a working agent in a 30-minute demo call, within 30 days of signing.",
      },
      {
        question: "What is in the partner portal?",
        answer:
          "The online training and certification, sales material and an overview of the client opportunities you registered, together in one place. We open it to our Founding Partners in January.",
      },
      {
        question: "How do you make sure two partners do not go after the same client?",
        answer:
          "You register each client opportunity with us, so it is always clear who works with which client.",
      },
      {
        question: "Where is client data hosted?",
        answer:
          "Wonka Workspace is built in Belgium and hosted in Europe, in Azure West Europe by default, and Wonka AI is ISO 27001 certified and GDPR and NIS 2 compliant.",
      },
      {
        question: "I do not work with Odoo. Can I still offer Wonka Workspace to my clients?",
        answer:
          "Yes. Wonka Workspace has 120+ connectors, from SharePoint, Teams and Outlook to Salesforce and other ERPs, so you can offer the same AI to clients on any stack.",
      },
      {
        question: "How do I get started?",
        answer:
          'Click "Become a partner" and book a 30-minute call with our team. We get to know your company and your clients, walk you through the program and see if we are a good fit.',
      },
    ] satisfies FaqItem[],
  },
};