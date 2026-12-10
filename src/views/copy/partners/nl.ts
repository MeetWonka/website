import type { FaqItem } from "@/lib/types";

export const PARTNERS_COPY_NL = {
  seo: {
    title:
      "Wonka AI-partnerprogramma · Bied soevereine AI aan uw klanten | Wonka AI",
    description:
      "Word Wonka AI-partner en bied uw klanten een soevereine, gecontroleerde Wonka Workspace uit België, met commissie per klant, opleiding en een partnerportaal.",
  },
  hero: {
    title: "Word solutionspartner.",
    subtitle:
      "Sluit u aan bij het Wonka AI-partnerprogramma en breng een gecontroleerde AI-workspace naar uw klanten met Wonka Workspace.",
    primaryCta: "Partner worden",
    secondaryCta: "Partner Event op ons kantoor · 17 december",
  },
  whyPartner: {
    heading: "Waarom partner worden van Wonka AI?",
    tourButton: "Bekijk de producttour",
    rows: [
      {
        number: "01",
        title: "AI waarin uw klanten hun data vertrouwen",
        body: "Wonka Workspace is gebouwd in België en gehost in Europa, met ISO 27001, GDPR en NIS 2, zodat u AI kunt inzetten in gereguleerde sectoren en bij grotere bedrijven zonder telkens opnieuw te discussiëren over waar data blijft.",
      },
      {
        number: "02",
        title: "Agents die op de systemen van uw klanten werken",
        body: "Met onze Odoo-connector en meer dan 120 andere bouwt uw team agents die lezen en handelen op ERP, CRM en documenten van de klant, en maakt u van AI een onderdeel van de projecten die u levert in plaats van een los chatvenster.",
      },
      {
        number: "03",
        title: "Een nieuwe inkomstenlijn naast uw projecten",
        body: "U verdient 15 tot 25 % commissie op elke licentie die uw klanten afnemen, afhankelijk van het plan, en Founding Partners betalen nooit een partnerbijdrage.",
      },
      {
        number: "04",
        title: "Alles wat u nodig heeft om het te verkopen",
        body: "Online opleiding en certificering, een partnerportaal met salesmateriaal en een plaats op onze partnerpagina.",
      },
    ],
  },
  partnerEvent: {
    title: "Partner Event",
    text: "Donderdag 17 december op ons kantoor in Diegem: een gerichte namiddag met mede-integrators, een korte masterclass, een live demo van AI-agents op Odoo en een drankje met het Wonka AI-team.",
    button: "Plaats aanvragen",
  },
  partnerEventModal: {
    title: "Partner Event",
    dateLine: "Donderdag 17 december 2026 · ons kantoor in Diegem",
    description:
      "Een gerichte namiddag op ons kantoor voor integrators die AI-agents op Odoo in de praktijk willen zien: korte masterclass, live demo en het Wonka AI-partnerprogramma, daarna een drankje met het team. We houden de groep beperkt zodat er tijd is om te praten en vragen te stellen.",
    mapsLabel: "Openen in Google Maps",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=(re)space+Airport,+De+Kleetlaan+2,+1831+Diegem",
    registerButton: "Plaats aanvragen",
    seeDetailsLabel: "Bekijk details",
    deadlineNote:
      "Schrijf u in vóór maandag 14 december. We ontvangen een beperkte groep op ons kantoor en bevestigen elke inschrijving persoonlijk.",
    closeAriaLabel: "Sluiten",
    details: [
      {
        id: "date",
        label: "Datum",
        value: "Donderdag 17 december 2026",
      },
      {
        id: "time",
        label: "Tijd",
        value:
          "Deuren open om 14u30, programma van 15u00 tot 16u00, drankjes tot 17u00",
      },
      {
        id: "location",
        label: "Locatie",
        value: "Kantoor Wonka AI, (re)space Airport, De Kleetlaan 2, 1831 Diegem",
        showMapsLink: true,
      },
      {
        id: "getting-there",
        label: "Route",
        value:
          "Parking op het terrein, station Diegem op vijf minuten wandelen",
      },
      {
        id: "language",
        label: "Taal",
        value: "Engels",
      },
      {
        id: "food",
        label: "Drankjes",
        value: "Na het programma, met het Wonka AI-team",
      },
    ],
  },
  whoCan: {
    heading: "Wie kan partner worden?",
    odoo: {
      title: "Odoo-integrators",
      body: "Wonka Workspace werkt op de Odoo van uw klant via onze eigen Odoo-connector, zodat uw consultants vanaf het eerste project agents kunnen bouwen voor offertes, opvolging van aankopen of wekelijkse salesrapporten, naast uw Odoo-implementaties.",
    },
    it: {
      title: "IT- en ERP-partners",
      body: "Werkt u niet met Odoo? U bent even welkom, want Wonka Workspace heeft meer dan 120 connectors, van SharePoint, Teams en Outlook tot Salesforce en andere ERP's, zodat u dezelfde AI kunt aanbieden op elke stack.",
      linkLabel: "Alle connectors bekijken",
      href: "/connectors",
      moreLabel: "en meer",
    },
    currentPartners: {
      heading: "Onze huidige partners",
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
    heading: "Wat u krijgt als partner.",
    cards: [
      {
        id: "training",
        title: "Online opleiding en certificering",
        body: "Leer het platform, het koppelen van Odoo en andere systemen en onze implementatiemethode in uw eigen tempo, en laat uw team certificeren met één werkende agent.",
        variant: "large-visual" as const,
      },
      {
        id: "portal",
        title: "Toegang tot het partnerportaal",
        body: "Opleiding, salesmateriaal en uw geregistreerde klantkansen, op één plek.",
        variant: "small" as const,
      },
      {
        id: "commission",
        stat: "15 tot 25 %",
        title: "Commissie op elke klant",
        body: "Verdien 15 tot 25 % commissie op de licenties van elke klant die u binnenbrengt, afhankelijk van het gekozen plan.",
        variant: "large-stat" as const,
      },
      {
        id: "listing",
        title: "Een plek op onze partnerpagina",
        body: "Gecertificeerde partners staan op wonka-ai.com, waar bedrijven een implementatiepartner zoeken.",
        variant: "small" as const,
      },
      {
        id: "services",
        stat: "100 %",
        title: "Van de services die u verkoopt, houdt u",
        body: "Implementatie, configuratie en support op Wonka Workspace blijven volledig van u. Wonka AI verdient enkel op productlicenties; u bepaalt en factureert het werk dat u aan uw klanten levert tegen uw eigen tarief.",
        variant: "large-stat" as const,
        wide: true,
      },
    ],
  },
  founding: {
    heading: "Word Founding Partner.",
    body: "De eerste 100 partners treden toe als Founding Partners en betalen nooit een partnerbijdrage.",
    button: "Partner worden",
  },
  howItWorks: {
    heading: "Zo werkt het.",
    bookMeetingLabel: "Meeting boeken",
    steps: [
      {
        title: "Een call plannen",
        body: "Een gesprek van 30 minuten om elkaar te leren kennen en te zien of we bij mekaar passen.",
      },
      {
        title: "Ondertekenen",
        body: "Het partnercontract en de licenties voor uw team.",
      },
      {
        title: "Certificeren",
        body: "Online opleiding en een korte demo van uw eerste agent.",
      },
      {
        title: "Eerste klant",
        body: "U levert uw eerste Wonka Workspace-project, met het partnerportaal en onze opleiding achter u.",
      },
      {
        title: "Vermelding",
        body: "Uw bedrijf op de Wonka AI-partnerpagina.",
      },
    ],
  },
  faq: {
    heading: "Vragen van partners.",
    items: [
      {
        question: "Wie kan partner worden?",
        answer:
          "Odoo-integrators, IT-partners, ERP-integrators en consultancies die software implementeren voor hun klanten en AI aan hun aanbod willen toevoegen.",
      },
      {
        question: "Wat kost het om partner te worden?",
        answer:
          "De eerste 100 partners treden toe als Founding Partners en betalen nooit een partnerbijdrage. Uw team werkt zelf in Wonka Workspace met minstens twee licenties; de voorwaarden bespreken we in het eerste gesprek.",
      },
      {
        question: "Hoe werkt de commissie?",
        answer:
          "U verdient 15 tot 25 % commissie op de licenties van elke klant die u binnenbrengt, afhankelijk van het gekozen plan. De volledige voorwaarden staan in het partnercontract dat we samen doornemen.",
      },
      {
        question: "Nemen jullie commissie op de services die we aanbieden?",
        answer: "Nee.",
      },
      {
        question: "Hoe raakt mijn team gecertificeerd?",
        answer:
          "Eén consultant voltooit de online opleiding en toont ons daarna een werkende agent in een demo-call van 30 minuten, binnen 30 dagen na ondertekening.",
      },
      {
        question: "Wat zit er in het partnerportaal?",
        answer:
          "Online opleiding en certificering, salesmateriaal en een overzicht van de klantkansen die u hebt geregistreerd, op één plek. We openen het in januari voor onze Founding Partners.",
      },
      {
        question: "Hoe voorkomen jullie dat twee partners dezelfde klant benaderen?",
        answer:
          "U registreert elke klantkans bij ons, zodat altijd duidelijk is wie met welke klant werkt.",
      },
      {
        question: "Waar worden klantdata gehost?",
        answer:
          "Wonka Workspace is gebouwd in België en gehost in Europa, standaard in Azure West Europe; Wonka AI is ISO 27001-gecertificeerd en GDPR- en NIS 2-conform.",
      },
      {
        question: "Werk ik niet met Odoo. Kan ik Wonka Workspace toch aanbieden?",
        answer:
          "Ja. Wonka Workspace heeft meer dan 120 connectors, van SharePoint, Teams en Outlook tot Salesforce en andere ERP's, voor dezelfde AI op elke stack.",
      },
      {
        question: "Hoe start ik?",
        answer:
          'Klik op "Partner worden" en boek een gesprek van 30 minuten met ons team. We leren uw bedrijf en uw klanten kennen, lopen het programma door en kijken of we bij mekaar passen.',
      },
    ] satisfies FaqItem[],
  },
};