import type { ApplicationSlug } from "./cinematic-content";

export type TimeExample = {
  singular: string;
  plural: string;
  weekly: number;
  now: number;
  withNauvi: number;
  scope: string;
};

type Situation = [question: string, answer: string];
type Guide = {
  time: TimeExample;
  heading: string;
  situations: [Situation, Situation];
};

export const guides: Record<ApplicationSlug, Guide> = {
  "offertes-voorbereiden": {
    time: {
      singular: "offerte", plural: "offertes", weekly: 6, now: 45, withNauvi: 15,
      scope: "Tel de tijd voor het overnemen van de meetstaat, het opzoeken van prijzen en de controle. Reken met Nauvi ook het aanvullen van ontbrekende tarieven mee.",
    },
    heading: "Als het bestek verandert",
    situations: [
      ["De architect stuurt een nieuwe meetstaat", "In revisie 03 staat 128 m² tegelwerk in plaats van 120 m². Tegen € 28,50 per m² komt er € 228 bij. De calculator ziet welke regel gewijzigd is en kiest de juiste versie voor verzending."],
      ["De klant levert ook de plinten", "Stel dat de prijslijst één tarief geeft voor levering en plaatsing. De agent markeert die regel voor nazicht. Je kiest het tarief voor plaatsing alleen en laat de leveringsafspraak opnemen in de offerte."],
    ],
  },
  "werfverslagen-maken": {
    time: {
      singular: "verslag", plural: "verslagen", weekly: 8, now: 30, withNauvi: 8,
      scope: "De rondgang blijft dezelfde. Vergelijk het uitschrijven van je notities en het invoegen van foto’s met de tijd voor inspreken, nakijken en verbeteren.",
    },
    heading: "Andere notities van de werf",
    situations: [
      ["“De loodgieter komt volgende week terug.”", "In het verslag staat de loodgieter bij het actiepunt. Een precieze datum ontbreekt. De werfleider belt de loodgieter en vult de dag in vóór hij het verslag deelt."],
      ["“De vochtplek is groter dan vrijdag.”", "De foto van vandaag komt bij de juiste ruimte in het verslag. Als de foto van vrijdag beschikbaar is, kan de werfleider beide vergelijken. De oorzaak blijft open tot iemand ze ter plaatse vaststelt."],
    ],
  },
  "leveranciers-vergelijken": {
    time: {
      singular: "vergelijking", plural: "vergelijkingen", weekly: 5, now: 35, withNauvi: 11,
      scope: "Tel het overtypen van prijzen, het omrekenen van eenheden en het controleren van de voorwaarden. Laat de wachttijd op een antwoord van de leverancier buiten de berekening.",
    },
    heading: "Wat kan de keuze nog veranderen?",
    situations: [
      ["De leverancier verkoopt alleen volle bundels", "Voor 80 meter heb je bij bundels van 6 meter minstens 14 bundels nodig. De vergelijking rekent met 84 meter en toont de 4 meter overschot. De aankoper gaat na of die elders bruikbaar is."],
      ["De goedkopere offerte komt te laat", "De ploeg heeft de profielen over zeven werkdagen nodig. Alleen A bevestigt levering binnen die termijn. Je kan B om een snellere levering vragen voor je beslist."],
    ],
  },
  "aanvragen-verwerken": {
    time: {
      singular: "aanvraag", plural: "aanvragen", weekly: 15, now: 14, withNauvi: 4,
      scope: "Vergelijk het lezen, klasseren en beantwoorden van een aanvraag met de tijd om het dossier en het antwoord van Nauvi na te kijken. De opmeting zelf tel je niet mee.",
    },
    heading: "Meer uit je inbox",
    situations: [
      ["Een klant stuurt later nog drie foto’s", "De agent herkent het dossiernummer in het onderwerp en stelt voor om de foto’s aan de bestaande aanvraag toe te voegen. Je ziet welke bijlagen nieuw zijn."],
      ["Eén mail gaat over twee werven", "Een syndicus vraagt een prijs voor twee traphallen op verschillende adressen. De agent splitst de gegevens per adres en zet de gemeenschappelijke contactpersoon bij beide aanvragen. Jij bevestigt de verdeling."],
    ],
  },
  "leverbonnen-verwerken": {
    time: {
      singular: "bon", plural: "bonnen", weekly: 40, now: 7, withNauvi: 2,
      scope: "Tel het zoeken naar de bestelling en de registratie op kantoor. Reken met Nauvi de foto, het nazicht en eventuele correcties mee. Het lossen en tellen duurt even lang.",
    },
    heading: "Nog twee leveringen",
    situations: [
      ["Een deellevering van 18 dozen", "De bestelling vermeldt 24 dozen. De agent zet 18 dozen klaar voor ontvangst en laat er 6 open. Het magazijn vraagt wanneer de rest komt."],
      ["Twee collega’s fotograferen dezelfde bon", "De leverancier, het bonnummer en de datum komen overeen. De tweede foto verschijnt bij de bestaande registratie. Het magazijn kijkt na of het om een dubbele inzending gaat."],
    ],
  },
  "facturen-opvolgen": {
    time: {
      singular: "dossier", plural: "dossiers", weekly: 12, now: 18, withNauvi: 6,
      scope: "Vergelijk per dossier de tijd voor het verzamelen van prestaties en het nakijken van open posten. Neem bij Nauvi de controle van de factuur en het laatste betaaloverzicht mee.",
    },
    heading: "Wanneer blijft een bedrag open?",
    situations: [
      ["Een werkbon wacht nog op akkoord", "Op een tweede bon staan drie extra uren. Die blijven apart tot de projectleider de prestaties bevestigt. De administratie ziet welke bon nog ontbreekt in het concept."],
      ["De klant heeft al € 300 betaald", "Na koppeling van de betaling aan F-094 blijft € 120 van de € 420 open. De medewerker controleert het saldo en past de herinnering aan vóór verzending."],
    ],
  },
  "offertes-opvolgen": {
    time: {
      singular: "offerte", plural: "offertes", weekly: 20, now: 9, withNauvi: 3,
      scope: "Tel het terugzoeken van de laatste offerte, het lezen van de afspraken en het schrijven van de mail. Reken bij Nauvi ook de laatste inboxcontrole en je aanpassingen mee.",
    },
    heading: "Wanneer stel je de mail uit?",
    situations: [
      ["De klant vraagt om pas in januari te bellen", "De belafspraak komt bij de offerte. De standaardmail voor volgende week vervalt. In januari ziet de verkoper ook waarom de klant wilde wachten."],
      ["De klant vraagt een andere afwerking", "Een mail over parket vervangt de vraag naar tegels. De agent zet een prijsherziening klaar als taak voor de calculator. De verkoper bepaalt wanneer de nieuwe versie opgevolgd wordt."],
    ],
  },
  "meerwerken-signaleren": {
    time: {
      singular: "wijziging", plural: "wijzigingen", weekly: 6, now: 25, withNauvi: 10,
      scope: "Vergelijk het zoeken in de offerte en uitschrijven van een wijziging met het controleren van de aangeduide afwijking. Opmeten en onderhandelen blijven bij je team.",
    },
    heading: "Wat zit al in de offerte?",
    situations: [
      ["De klant vraagt twee extra stopcontacten", "Er staan er acht op de goedgekeurde meetstaat. De werfnotitie vermeldt er tien. De agent zet het verschil bij de oorspronkelijke post. De projectleider bespreekt de prijs met de klant."],
      ["De schilder meldt een tweede verflaag", "Het bestek vermeldt al twee afwerkingslagen. De agent toont die passage bij de melding. De projectleider kan de melding sluiten zodra hij heeft nagekeken dat het om dezelfde ruimte gaat."],
    ],
  },
  "werfplanning-ondersteunen": {
    time: {
      singular: "herplanning", plural: "herplanningen", weekly: 8, now: 22, withNauvi: 7,
      scope: "Tel de tijd om vrije momenten te zoeken en de planning aan te passen. Laat de vijf uur tussen de geplande start en de levering buiten de berekening. Reken het overleg met je ploeg wel mee.",
    },
    heading: "Wat kan er nog botsen?",
    situations: [
      ["Twee ploegen rekenen op dezelfde lift", "De lift staat donderdag van 8 tot 11 uur op twee werven ingepland. De planner ziet beide reservaties en kan de tweede ploeg een vrij blok in de namiddag voorstellen."],
      ["De vorige ploeg is nog niet klaar", "De stukadoor meldt dat hij ook vrijdag nog in de inkomhal werkt. De schilder staat daar vrijdag ingepland. De agent wijst de overlap aan en stelt voor eerst een andere ruimte af te werken."],
    ],
  },
  "werfmarges-bewaken": {
    time: {
      singular: "werf", plural: "werven", weekly: 5, now: 40, withNauvi: 10,
      scope: "Vergelijk per werf het verzamelen van uren en kosten en het uitrekenen van de marge met de controle van het overzicht. Neem ook de tijd voor het uitzoeken van afwijkingen mee.",
    },
    heading: "Waar komt het verschil vandaan?",
    situations: [
      ["Een levering staat op de verkeerde werf", "Op de bon staat Parklaan, in de boeking Kerkstraat. De agent legt beide referenties voor. Na correctie door de administratie rekent de projectleider de marge op beide werven opnieuw na."],
      ["De onderaannemer heeft nog niet gefactureerd", "Een goedgekeurde bestelling van € 1.200 ontbreekt in de boekingen. De projectleider kan die apart in de prognose opnemen en bij ontvangst koppelen aan de factuur om dubbeltelling te vermijden."],
    ],
  },
};

export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} uur ${rest} min` : `${hours} uur`;
}
