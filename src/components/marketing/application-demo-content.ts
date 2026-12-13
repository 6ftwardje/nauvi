import type { ComponentType } from "react";
import {
  Calculator, CalendarDays, ClipboardCheck, ClipboardList, FileText, Mail, MessageSquare,
  Package, Phone, ReceiptText, Ruler, Truck, type LucideIcon,
} from "lucide-react";
import type { ApplicationSlug } from "./cinematic-content";
import { InvoiceExample, MarginExample, SupplierExample } from "./cost-examples";
import { ChangeExample, DeliveryExample, PlanningExample } from "./field-examples";
import { FollowUpExample, IntakeExample } from "./sales-examples";

type Source = {
  icon: LucideIcon;
  title: string;
  reference: string;
  text?: string;
  lines?: [string, string][];
};

export type StructuredSlug = Exclude<ApplicationSlug, "offertes-voorbereiden" | "werfverslagen-maken">;

type ApplicationDemo = {
  title: string;
  intro: string;
  sources: [Source, Source];
  output: { title: string; context: string; Example: ComponentType };
  review: string[];
  worksheet: string;
  bring: string;
  related: { slug: ApplicationSlug; label: string };
};

export const applicationDemos: Record<StructuredSlug, ApplicationDemo> = {
  "leveranciers-vergelijken": {
    title: "Wie levert 80 meter gevelprofiel het voordeligst?",
    intro: "Leverancier B vraagt 40 cent minder per meter. Hoeveel mag het transport kosten voor dat voordeel verdwijnt? Vul bij de vergelijking een prijs in.",
    sources: [
      {
        icon: Truck, title: "Offerte A", reference: "Levering op de werf · excl. btw",
        lines: [["Gevelprofiel", "80 m × € 10,50"], ["Transport", "€ 75"], ["Levering", "Binnen 5 werkdagen"]],
      },
      {
        icon: Package, title: "Offerte B", reference: "Afhaling in het depot · excl. btw",
        lines: [["Gevelprofiel", "80 m × € 10,10"], ["Transport", "Op aanvraag"], ["Afhaling", "Na 12 werkdagen"]],
      },
    ],
    output: { title: "Gevelprofielen voor de werf", context: "80 meter · bedragen excl. btw", Example: SupplierExample },
    review: [
      "Gaat het bij beide leveranciers om hetzelfde profiel en dezelfde afwerking?",
      "Vraag B een prijs en een datum voor levering op de werf.",
      "Stem de leverdatum af met de werfleider en kies welke offerte op de bestelbon komt.",
    ],
    worksheet: "Prijsvergelijking gevelprofielen",
    bring: "twee leveranciersoffertes voor dezelfde post",
    related: { slug: "leverbonnen-verwerken", label: "Volg de levering op de werf" },
  },
  "aanvragen-verwerken": {
    title: "Een terras van ongeveer 72 m²",
    intro: "Lotte wil haar terras laten renoveren. Haar mail bevat genoeg om een dossier te openen. Bekijk welke vragen overblijven en hoe haar antwoord het dossier aanvult.",
    sources: [
      {
        icon: Mail, title: "Mail van Lotte", reference: "Terrasrenovatie · 1 foto in bijlage",
        text: "Dag, we willen aan het Lindeplein ons terras laten vernieuwen. Het is ongeveer 72 m². Lukt dat in april? Ik stuur alvast een foto mee.",
      },
      {
        icon: ClipboardList, title: "Afspraken bij een aanvraag", reference: "Werkwijze van het kantoor",
        text: "Noteer wie de werken aanvraagt, waar we moeten zijn en hoe we het materiaal tot op de werf krijgen. Hou de gewenste timing bij. Bevestig de oppervlakte pas na opmeting.",
      },
    ],
    output: { title: "Terrasrenovatie Lindeplein", context: "Nieuwe aanvraag · Lotte", Example: IntakeExample },
    review: [
      "Zoek na of er al een dossier voor dit adres bestaat en controleer de bijlage.",
      "Laat de opmeter de oppervlakte en de doorgang voor het materiaal bevestigen.",
      "Kijk de mail na en toets de gewenste maand aan de planning voor je een datum belooft.",
    ],
    worksheet: "Aanvraag Lindeplein",
    bring: "een geanonimiseerde aanvraag uit je inbox",
    related: { slug: "offertes-voorbereiden", label: "Bekijk het offertevoorbeeld" },
  },
  "leverbonnen-verwerken": {
    title: "Alles geleverd, twee dozen beschadigd",
    intro: "De aantallen op de bon en de bestelling kloppen. De ploeg meldt wel schade. Bekijk wat het magazijn moet nakijken en welke mail de leverancier kan krijgen.",
    sources: [
      {
        icon: Truck, title: "Leverbon LB-118", reference: "Parklaan · ontvangst door de ploeg",
        lines: [["Referentie", "PO-41"], ["Gevelprofielen", "24 dozen"]],
        text: "De ploeg noteert op de bon dat twee dozen bij aankomst beschadigd zijn.",
      },
      {
        icon: Package, title: "Bestelling PO-41", reference: "Parklaan · gevelwerken",
        lines: [["Besteld", "24 dozen"], ["Product", "Gevelprofielen"]],
        text: "Registreer schade apart. Het magazijn neemt contact op met de leverancier.",
      },
    ],
    output: { title: "24 dozen gevelprofielen", context: "LB-118 · PO-41 · Parklaan", Example: DeliveryExample },
    review: [
      "Komen het bonnummer, de bestelling en de werf overeen met de foto?",
      "Controleer of alleen de verpakking beschadigd is of ook de profielen.",
      "Beslis over aanvaarding of omruiling en voeg de schadefoto toe aan het dossier.",
    ],
    worksheet: "Ontvangst en schademelding",
    bring: "een leverbon en de bijbehorende bestelling",
    related: { slug: "werfplanning-ondersteunen", label: "Bekijk wat een late levering doet" },
  },
  "facturen-opvolgen": {
    title: "€ 900 nieuw werk en een oudere factuur",
    intro: "De werkbon van deze week is goedgekeurd. In de boekhouding staat ook nog € 420 open. Test wat er met de herinnering gebeurt als de klant intussen betaald heeft.",
    sources: [
      {
        icon: ClipboardCheck, title: "Goedgekeurde prestaties", reference: "Werkbon Parklaan · excl. btw",
        lines: [["Gewerkte uren", "12 uur"], ["Uurtarief", "€ 55"], ["Materiaal", "€ 240"]],
      },
      {
        icon: ReceiptText, title: "Openstaande posten", reference: "Boekhouding · 26 november",
        lines: [["Eerdere factuur", "F-094"], ["Vervaldag", "19 november"], ["Openstaand saldo", "€ 420"]],
      },
    ],
    output: { title: "Facturatie Parklaan", context: "Stand op 26 november", Example: InvoiceExample },
    review: [
      "Vergelijk de uren en materialen met de goedgekeurde werkbonnen.",
      "Controleer de facturatiegegevens en de btw in je eigen systeem.",
      "Ga na of F-094 intussen betaald of betwist is voor je een herinnering verstuurt.",
    ],
    worksheet: "Facturatie en betaalopvolging",
    bring: "een goedgekeurde werkbon en een overzicht van openstaande facturen",
    related: { slug: "werfmarges-bewaken", label: "Bekijk de werfmarge" },
  },
  "offertes-opvolgen": {
    title: "Een week na de offerte voor vloer en plinten",
    intro: "Bram zou de offerte intern bespreken. Vandaag zou je hem opnieuw contacteren. Bekijk welke taak een nieuw antwoord van Bram oplevert.",
    sources: [
      {
        icon: FileText, title: "Offerte O-214", reference: "Versie 2 · vloer en plinten",
        lines: [["Klant", "Bram"], ["Verstuurd", "19 november"], ["Opvolgdatum", "26 november"]],
      },
      {
        icon: Phone, title: "Gespreksnotitie", reference: "Telefoon met Bram · 19 november",
        text: "Bram overlegt eerst met zijn collega’s. Volgende week vragen of de voorgestelde startperiode past. De planner moet de beschikbaarheid van de ploeg nog bevestigen.",
      },
    ],
    output: { title: "Offerte O-214", context: "Opvolging · 26 november", Example: FollowUpExample },
    review: [
      "Is er via een ander kanaal al een antwoord binnengekomen?",
      "Kijk na of versie 2 nog geldt en of de startperiode haalbaar is.",
      "Spreek af wie Bram terugbelt of mailt en zet de volgende afspraak in het dossier.",
    ],
    worksheet: "Opvolging van offerte O-214",
    bring: "een openstaande offerte en de afspraak over opvolging",
    related: { slug: "aanvragen-verwerken", label: "Bekijk de eerste klantmail" },
  },
  "meerwerken-signaleren": {
    title: "De installateur stelt een ander tracé voor",
    intro: "De leiding zou door het gelijkvloers lopen. Tijdens de rondgang komt een omweg ter sprake. Leg beide routes naast elkaar en bekijk welke meters nog opgemeten moeten worden.",
    sources: [
      {
        icon: Ruler, title: "Goedgekeurde offerte", reference: "Parklaan · plan P3",
        lines: [["Leidingtracé", "Via het gelijkvloers"], ["Opgenomen lengte", "38 m"]],
      },
      {
        icon: MessageSquare, title: "Notitie van de installateur", reference: "Werfrondgang · 26 november",
        text: "Langs de achterzijde hebben we meer plaats. Ik schat dat we dan een meter of veertien extra nodig hebben. Kunnen we dat eerst met de klant bespreken?",
      },
    ],
    output: { title: "Een omweg van circa 14 meter", context: "Parklaan · leidingtracé · 26 november", Example: ChangeExample },
    review: [
      "Laat de installateur de voorgestelde route en de extra lengte ter plaatse opmeten.",
      "Controleer welke prijsafspraken gelden en wie het meerwerk mag goedkeuren.",
      "Voeg het akkoord en het aangepaste plan toe voor je de wijziging doorgeeft aan de ploeg.",
    ],
    worksheet: "Melding van mogelijk meerwerk",
    bring: "een werfnotitie en de goedgekeurde offerte",
    related: { slug: "werfverslagen-maken", label: "Beluister een werfnotitie" },
  },
  "werfplanning-ondersteunen": {
    title: "De profielen komen vijf uur na de ploeg",
    intro: "Maandagochtend staat ploeg B op de Parklaan. De leverancier bevestigt de levering pas voor de namiddag. Vergelijk de huidige planning met het voorstel voor dinsdag.",
    sources: [
      {
        icon: CalendarDays, title: "Ploegplanning", reference: "Ploeg B · Parklaan",
        lines: [["Ma 30 nov. · 8 uur", "Profielen plaatsen"], ["Di 1 dec. · 8 uur", "Voorlopig vrij"]],
      },
      {
        icon: Truck, title: "Leverbevestiging", reference: "Gevelprofielen · Parklaan",
        text: "De vrachtwagen komt maandag 30 november om 13 uur toe. Kunnen jullie bevestigen wie de levering in ontvangst neemt?",
      },
    ],
    output: { title: "Agenda van ploeg B", context: "Parklaan · 30 november en 1 december", Example: PlanningExample },
    review: [
      "Zoek een andere taak voor maandagochtend en controleer of dinsdag nog vrij is.",
      "Spreek af wie de profielen ontvangt en controleert of de levering compleet is.",
      "Stem de nieuwe start af met de werfleider en verwittig de betrokken ploegen.",
    ],
    worksheet: "Ploegplanning en levering",
    bring: "een weekplanning en een bevestigde leverdatum",
    related: { slug: "leverbonnen-verwerken", label: "Bekijk de ontvangst op de werf" },
  },
  "werfmarges-bewaken": {
    title: "Wat doet € 780 extra materiaal met je marge?",
    intro: "De boekingen op Parklaan liggen al € 520 boven het budget. Eén materiaalpost wacht nog op nazicht. Tel hem mee om te zien wat er van de aanneemsom overblijft.",
    sources: [
      {
        icon: Calculator, title: "Goedgekeurd budget", reference: "Aanneemsom € 24.000 · excl. btw",
        lines: [["Werkuren", "€ 8.500"], ["Materiaal", "€ 6.400"], ["Onderaanneming", "€ 3.700"]],
        text: "De begrote kosten bedragen samen € 18.600.",
      },
      {
        icon: ReceiptText, title: "Kostenoverzicht", reference: "Geboekt op Parklaan · excl. btw",
        lines: [["Werkuren", "€ 8.780"], ["Materiaal", "€ 6.640"], ["Onderaanneming", "€ 3.700"]],
        text: "Een extra materiaalpost van € 780 staat nog open voor controle.",
      },
    ],
    output: { title: "Werfmarge Parklaan", context: "Aanneemsom € 24.000 · excl. btw", Example: MarginExample },
    review: [
      "Kijk na of alle uren en facturen bij deze werf en periode horen.",
      "Vergelijk de € 780 met de bestelling en de leverbon. Is die post al ergens meegeteld?",
      "Bepaal welke kosten nog volgen voor je de verwachte eindmarge doorgeeft.",
    ],
    worksheet: "Nacalculatie Parklaan",
    bring: "een werfbudget en een actueel kostenoverzicht",
    related: { slug: "facturen-opvolgen", label: "Bekijk het facturatievoorbeeld" },
  },
};
