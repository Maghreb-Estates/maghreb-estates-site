// ============================================================================
// AANBOD VAN AANBODPARTNER LYS IMMO (Lys Immobilier, hoofdkantoor Casablanca)
//
// Bron: het projectoverzicht op lysimmobilier.com (9 projecten) plus de eigen
// projectsites atlassignature.ma en lysimmoakenzagolfresortmarrakech.com en
// de brochures die daar online staan. Peildatum 2026-12-09.
//
// Geplaatst (5): Océanid Résidence en Lilia Flores (appartementen, Dar Bouazza),
// CityZen Bouskoura (bouwkavels), Atlas Signature (villakavels + villa's,
// Marrakech) en Akenza Golf Resort (villakavels, Marrakech).
// Bewust NIET geplaatst (zie AANBOD-INVENTARIS.md):
// - Lilia Beach: verkaveling, volgens eigen brochure al voor 95% verkocht.
// - Abraj Al Mouhit: sociale/economische woningbouw met koperseisen.
// - Lotissement Ismailia (Berrechid): kavels voor hotel/kantoor/handel, te weinig gegevens.
// - Atlas Luxury Living: dunne gegevens, sfeerbeelden, mogelijk overlap met Atlas Signature.
//
// Dar Bouazza en Bouskoura vallen onder de stadspagina Casablanca (wijk = plaats).
// Geen prijzen gepubliceerd door de bron → "Op aanvraag". Teksten zijn eigen
// herschrijvingen. Partnernaam niet publiek (geen developer-veld).
// Voorraad is niet bevestigd → de pagina toont "Vraag de actuele beschikbaarheid op".
// ============================================================================

import type { Project } from './projecten';
import { render, plan } from './aanbodFoto';

const gecontroleerd = '2026-12-09';
const partner = 'Lys Immo (Lys Immobilier)';

export const lysProjecten: Project[] = [
  // ── OCÉANID RÉSIDENCE — Dar Bouazza (regio Casablanca) ────────────────────
  (() => {
    const d = 'oceanid-residence/oceanid-residence-dar-bouazza';
    const g = [
      render(`${d}-binnentuin-zwembad.jpg`, 'Zwembad in de binnentuin van Océanid Résidence in Dar Bouazza'),
      render(`${d}-gebouwen-tuin.jpg`, 'Gebouwen met golvende balkons rond de aangelegde tuin'),
      render(`${d}-zwembad-parasols.jpg`, 'Zwembad met parasols en ligbedden tussen de gebouwen'),
      render(`${d}-woonkamer.jpg`, 'Woonkamer met zithoek (voorbeeldinrichting)'),
    ];
    return {
      slug: 'oceanid-residence',
      naam: 'Océanid Résidence',
      stad: 'casablanca',
      stadNaam: 'Casablanca',
      regio: 'Casablanca-Settat',
      wijk: 'Dar Bouazza',
      types: ['Appartementen', 'Handelsruimten'],
      kort: 'Beveiligde residentie in de kustplaats Dar Bouazza bij Casablanca: studio’s en appartementen met 1 tot 3 slaapkamers rond tuinen met zwembaden, met fitness en kids club.',
      intro:
        'Océanid Résidence is een afgesloten en beveiligde woonresidentie in Dar Bouazza, de kustplaats ten zuidwesten van Casablanca. De architectuur verwijst naar art deco, met golvende balkons die aan de oceaan doen denken. Het aanbod bestaat uit studio’s en appartementen met één tot drie slaapkamers, in het middensegment. Maghreb Estates begeleidt u bij de keuze, de dossiercontrole en de aankoop.',
      omschrijving: [
        'Het masterplan in de brochure toont twintig gebouwen van vier en vijf verdiepingen (R+4 en R+5) met studio’s, appartementen en handelsruimten. De gebouwen staan rond aangelegde tuinen met zwembaden. De residentie is afgesloten en beveiligd en heeft eigen parkeerplaatsen.',
        'Er zijn vijf woningtypen, elk met een eigen naam: studio Rivage, appartement Marin met één slaapkamer, appartement Lagune met twee slaapkamers, Mistral met twee slaapkamers en een kitchenette, en Côte met drie slaapkamers. Volgens de ontwikkelaar krijgen de woningen een uitgeruste keuken, verzorgde badkamers, geluids- en warmte-isolatie, centrale airconditioning, parket en tegelwerk.',
        'Voor de bewoners zijn er volgens de ontwikkelaar zwembaden, groenzones, een fitnessruimte, een kids club, een speelplek en smart-home-voorzieningen. De ontwikkelaar publiceert geen prijzen en geen opleverdatum. Wij vragen de actuele beschikbaarheid en prijzen voor u op en controleren vóór aankoop de eigendomstitel en het koopcontract.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Dar Bouazza (regio Casablanca)' },
        { label: 'Type', waarde: 'Studio’s en appartementen (1–3 slaapkamers)' },
        { label: 'Woonoppervlak', waarde: 'Circa 36–91 m², afhankelijk van het type' },
        { label: 'Opzet', waarde: 'Afgesloten residentie, R+4 en R+5' },
        { label: 'Segment', waarde: 'Middensegment (moyen standing)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Zwembaden in aangelegde tuinen',
        'Fitnessruimte',
        'Kids club en speelplek',
        'Smart-home-voorzieningen',
        'Afgesloten en beveiligde residentie',
        'Eigen parkeerplaatsen',
        'Centrale airconditioning en geluids- en warmte-isolatie',
        'Handelsruimten binnen het project',
      ],
      woningtypen: [
        { type: 'Studio — Rivage', details: 'Circa 36–60 m²' },
        { type: 'Appartement 1 slaapkamer — Marin', details: 'Circa 46–67 m²' },
        { type: 'Appartement 2 slaapkamers — Lagune', details: 'Circa 42–80 m²' },
        { type: 'Appartement 2 slaapkamers met kitchenette — Mistral', details: 'Circa 55–65 m²' },
        { type: 'Appartement 3 slaapkamers — Côte', details: 'Circa 83–91 m²' },
        { type: 'Handelsruimte', details: 'Oppervlakte en beschikbaarheid op aanvraag' },
      ],
      ligging:
        'Océanid Résidence ligt in Dar Bouazza, aan de Atlantische kust ten zuidwesten van Casablanca. Volgens de brochure liggen het strand van Tamaris en het Tamaris Aquapark in de buurt, ligt Morocco Mall op ongeveer tien minuten en zijn internationale scholen, zoals de Groupe scolaire Condorcet, en winkels voor de dagelijkse boodschappen dichtbij.',
      mapsQuery: 'Dar Bouazza, Casablanca, Marokko',
      bron: 'https://lysimmobilier.com/nos-projets/oceanid-residence-dar-bouazza/',
      partner,
      bronnen: [
        { url: 'https://lysimmobilier.com/nos-projets/oceanid-residence-dar-bouazza/', soort: 'online', gecontroleerd, notitie: 'Projectpagina met typen en oppervlakten. Algemene stockbeelden (spa, kids club, smart home, speelruimte, parking) niet gebruikt.' },
        { url: 'https://lysimmobilier.com/wp-content/uploads/2026/10/brochure-oceanid.pdf', soort: 'online', gecontroleerd, notitie: 'Brochure: masterplan 20 gebouwen R+4/R+5, ligging, afwerking, renders.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plattegrond-studio-rivage.jpg`, 'Plattegrond studio Rivage (3D-weergave)'),
        plan(`${d}-plattegrond-1-slaapkamer-marin.jpg`, 'Plattegrond appartement Marin met één slaapkamer (3D-weergave)'),
        plan(`${d}-plattegrond-2-slaapkamers-lagune.jpg`, 'Plattegrond appartement Lagune met twee slaapkamers (3D-weergave)'),
        plan(`${d}-plattegrond-2-slaapkamers-mistral.jpg`, 'Plattegrond appartement Mistral met twee slaapkamers en kitchenette (3D-weergave)'),
        plan(`${d}-plattegrond-3-slaapkamers-cote.jpg`, 'Plattegrond appartement Côte met drie slaapkamers (3D-weergave)'),
        plan(`${d}-masterplan.jpg`, 'Masterplan uit de brochure: twintig gebouwen in R+4 en R+5'),
        plan(`${d}-situatiekaart.jpg`, 'Situatiekaart met strand, Tamaris Aquapark en scholen in de omgeving'),
      ],
    };
  })(),

  // ── LILIA FLORES — Dar Bouazza (regio Casablanca) ─────────────────────────
  (() => {
    const d = 'lilia-flores/lilia-flores-dar-bouazza';
    const g = [
      render(`${d}-gebouwen-groen.jpg`, 'Gebouwen van Lilia Flores in Dar Bouazza met grasveld en palmen'),
      render(`${d}-straatgevel-winkels.jpg`, 'Straatgevel van Lilia Flores met winkels op de begane grond'),
      render(`${d}-straatbeeld.jpg`, 'Straatbeeld langs Lilia Flores met handelsruimten en appartementen'),
    ];
    return {
      slug: 'lilia-flores',
      naam: 'Lilia Flores',
      stad: 'casablanca',
      stadNaam: 'Casablanca',
      regio: 'Casablanca-Settat',
      wijk: 'Dar Bouazza',
      types: ['Appartementen', 'Handelsruimten'],
      kort: 'Afgesloten residentie in Dar Bouazza met 77 appartementen van 1 tot 3 slaapkamers in zes gebouwen, met zwembad, fitness en winkels aan de straatzijde.',
      intro:
        'Lilia Flores is een afgesloten en beveiligde woonresidentie aan de Route Errahma in Dar Bouazza, ten zuidwesten van Casablanca. Volgens de ontwikkelaar bestaat het project uit zes gebouwen van drie verdiepingen, met 77 appartementen van circa 40 tot 105 m² en 33 handelsruimten. Maghreb Estates begeleidt u bij de keuze, de dossiercontrole en de aankoop.',
      omschrijving: [
        'De winkels liggen op de begane grond aan de straatzijde, de appartementen op de verdiepingen daarboven. De ontwikkelaar richt zich op het middensegment met een verzorgde afwerking. De appartementen hebben een ingerichte keuken en een terras, en er is parkeergelegenheid.',
        'Er zijn drie hoofdtypen: Iris met één slaapkamer (circa 40 m²), Jasmine met twee slaapkamers (circa 60 m²) en Lys met drie slaapkamers (circa 85 m²). Volgens de ontwikkelaar heeft de residentie een zwembad, een fitnessruimte, groenzones en domotica.',
        'De ontwikkelaar publiceert geen prijzen en geen opleverdatum. Wij vragen de actuele beschikbaarheid en prijzen voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Dar Bouazza (regio Casablanca)' },
        { label: 'Type', waarde: 'Appartementen (1–3 slaapkamers) en handelsruimten' },
        { label: 'Woonoppervlak', waarde: 'Circa 40–105 m²' },
        { label: 'Omvang', waarde: '6 gebouwen, 77 appartementen, 33 handelsruimten (volgens de ontwikkelaar)' },
        { label: 'Opzet', waarde: 'Afgesloten residentie, 3 verdiepingen' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Zwembad',
        'Fitnessruimte',
        'Groenzones',
        'Domotica (smart home)',
        'Ingerichte keuken en terras',
        'Parkeergelegenheid',
        'Afgesloten en beveiligde residentie',
        'Winkels aan de straatzijde',
      ],
      woningtypen: [
        { type: 'Appartement 1 slaapkamer — Iris', details: 'Circa 40 m²' },
        { type: 'Appartement 2 slaapkamers — Jasmine', details: 'Circa 60 m²' },
        { type: 'Appartement 3 slaapkamers — Lys', details: 'Circa 85 m²' },
        { type: 'Handelsruimte', details: '33 handelsruimten (volgens de ontwikkelaar); oppervlakte op aanvraag' },
      ],
      ligging:
        'Lilia Flores ligt aan de Route Errahma in Dar Bouazza. Volgens de ontwikkelaar ligt de Route d’Azemmour op ongeveer twee minuten en het strand van Dar Bouazza op ongeveer vijf minuten. Via de Route d’Azemmour is Casablanca goed bereikbaar.',
      mapsQuery: 'Route Errahma, Dar Bouazza, Marokko',
      bron: 'https://lysimmobilier.com/nos-projets/lilia-flores/',
      partner,
      bronnen: [
        { url: 'https://lysimmobilier.com/nos-projets/lilia-flores/', soort: 'online', gecontroleerd, notitie: 'Projectpagina. Stockbeelden (gym, smart home, strand) niet gebruikt.' },
        { url: 'https://lysimmobilier.com/wp-content/uploads/2026/10/Brochure-Lilia-Flores.pdf', soort: 'online', gecontroleerd, notitie: 'Brochure: 6 gebouwen, 77 appartementen (40–105 m²), 33 winkels, typen Iris/Jasmine/Lys, verdiepingsplannen per gebouw.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plattegrond-type-iris-1-slaapkamer.jpg`, 'Plattegrond appartement Iris met één slaapkamer, circa 40 m² (3D-weergave)'),
        plan(`${d}-plattegrond-type-jasmine-2-slaapkamers.jpg`, 'Plattegrond appartement Jasmine met twee slaapkamers, circa 60 m² (3D-weergave)'),
        plan(`${d}-plattegrond-type-lys-3-slaapkamers.jpg`, 'Plattegrond appartement Lys met drie slaapkamers, circa 85 m² (3D-weergave)'),
        plan(`${d}-situatiekaart.jpg`, 'Luchtkaart met de ligging aan de Route d’Azemmour in Dar Bouazza'),
      ],
    };
  })(),

  // ── CITYZEN BOUSKOURA — Bouskoura (regio Casablanca) ──────────────────────
  (() => {
    const d = 'city-zen-bouskoura/city-zen-bouskoura';
    const g = [
      render(`${d}-masterplan-tranches.jpg`, 'Luchtbeeld van het masterplan van CityZen Bouskoura met de fasen en geplande voorzieningen'),
      render(`${d}-voorbeeldvilla.jpg`, 'Voorbeeld van een villa die op een kavel gebouwd kan worden'),
    ];
    return {
      slug: 'city-zen-bouskoura',
      naam: 'CityZen Bouskoura',
      stad: 'casablanca',
      stadNaam: 'Casablanca',
      regio: 'Casablanca-Settat',
      wijk: 'Bouskoura',
      types: ['Bouwkavels'],
      kort: 'Verkaveling van circa 15 hectare in Bouskoura, op ongeveer een kwartier van Casablanca: 302 kavels van 200 tot 400 m² voor halfvrijstaande villa’s of rijwoningen.',
      intro:
        'CityZen Bouskoura is een verkaveling van ongeveer 15 hectare in Bouskoura, ten zuiden van Casablanca. Het project is opgedeeld in fasen en telt volgens de ontwikkelaar 302 kavels van 200 tot 400 m² voor halfvrijstaande villa’s of rijwoningen. U koopt een kavel en laat daarop uw eigen woning bouwen. Maghreb Estates begeleidt u bij de keuze van een kavel, de controle van de papieren en de aankoop.',
      omschrijving: [
        'De kavels liggen in een nieuwe woonwijk met groenzones. In het masterplan zijn een school, een crèche, een moskee, een buurtsupermarkt, een winkelplein en een sportcentrum opgenomen. Dat zijn geplande voorzieningen; wij vragen voor u na wat er al gerealiseerd is en wat nog volgt.',
        'Volgens de ontwikkelaar zijn de kavels bestemd voor halfvrijstaande villa’s of rijwoningen. U kiest zelf de kavel, de oppervlakte, de indeling en de materialen van uw woning. Het villabeeld in de galerij is een voorbeeld van de ontwikkelaar; bij de kavel hoort geen woning. De geldende bouwvoorschriften vragen wij voor u op.',
        'Het project heeft directe toegang tot de snelweg en ligt volgens de ontwikkelaar op ongeveer een kwartier van Casablanca. De ontwikkelaar publiceert geen prijzen en geen actuele kavellijst. Wij vragen de beschikbare kavels en prijzen op. Vóór de aankoop controleren wij de eigendomstitel van de kavel, de vergunning van de verkaveling en de bouwvoorschriften.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Bouskoura (regio Casablanca)' },
        { label: 'Type', waarde: 'Bouwkavels voor villa’s' },
        { label: 'Kavels', waarde: '302 kavels van circa 200–400 m² (volgens de ontwikkelaar)' },
        { label: 'Terrein', waarde: 'Circa 15 hectare, in fasen' },
        { label: 'Bouwvorm', waarde: 'Halfvrijstaande villa of rijwoning' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Groenzones in de wijk',
        'School en crèche (gepland)',
        'Moskee (gepland)',
        'Buurtsupermarkt en winkelplein (gepland)',
        'Sportcentrum (gepland)',
        'Directe toegang tot de snelweg',
      ],
      woningtypen: [
        { type: 'Bouwkavel', details: 'Circa 200–400 m², voor een halfvrijstaande villa of rijwoning' },
      ],
      ligging:
        'CityZen Bouskoura ligt in Bouskoura, ten zuiden van Casablanca, met directe toegang tot de snelweg. Het centrum van Casablanca ligt volgens de ontwikkelaar op ongeveer vijftien minuten rijden.',
      mapsQuery: 'Bouskoura, Marokko',
      bron: 'https://lysimmobilier.com/nos-projets/city-zen-bouskoura/',
      partner,
      bronnen: [
        { url: 'https://lysimmobilier.com/nos-projets/city-zen-bouskoura/', soort: 'online', gecontroleerd, notitie: 'Projectpagina. Stockbeelden (supermarkt, moskee, gym, klaslokaal) niet gebruikt.' },
        { url: 'https://lysimmobilier.com/wp-content/uploads/2026/10/Brochure-CityZen-Lys-Immo-digital.pdf', soort: 'online', gecontroleerd, notitie: 'Brochure: 15 ha, 302 kavels 200–400 m², villa’s jumelées of en bande, geplande voorzieningen, kavelplan per fase.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── ATLAS SIGNATURE — Marrakech, Palmeraie ────────────────────────────────
  (() => {
    const d = 'atlas-signature/atlas-signature-marrakech';
    const g = [
      render(`${d}-voorbeeldvilla-zwembad.jpg`, 'Villa met privézwembad en tuin in Atlas Signature'),
      render(`${d}-entree-residentie.jpg`, 'Entree van het afgesloten domein Atlas Signature'),
      render(`${d}-luchtbeeld-villas.jpg`, 'Luchtbeeld van de kavels en lanen van Atlas Signature'),
      render(`${d}-luchtbeeld-kavels.jpg`, 'Luchtbeeld van het domein met villa’s langs de toegangsweg'),
      render(`${d}-voorzieningen-restaurant.jpg`, 'Voorzieningengebouw met café-restaurant binnen de residentie'),
      render(`${d}-voorbeeld-slaapkamer.jpg`, 'Slaapkamer in een villa (voorbeeldinrichting)'),
    ];
    return {
      slug: 'atlas-signature',
      naam: 'Atlas Signature',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Palmeraie',
      types: ['Villakavels', "Villa's"],
      kort: 'Afgesloten domein in de Palmeraie van Marrakech met 118 villakavels van circa 400 tot 690 m² en villa’s met 4 of 5 suites, privézwembad en tuin.',
      intro:
        'Atlas Signature is een afgesloten en beveiligd woondomein in de Palmeraie van Marrakech, in een groene omgeving bij de golfbanen. Volgens de ontwikkelaar telt het domein 118 kavels voor villa’s, van circa 400 tot 690 m². U kunt een kavel kopen en zelf bouwen, of kiezen voor een villa van de ontwikkelaar. Maghreb Estates begeleidt u bij de keuze, de dossiercontrole en de aankoop.',
      omschrijving: [
        'Het domein biedt twee vormen van aanbod. U kunt een kavel kopen en daarop uw eigen villa laten bouwen; de brochure beschrijft de kavels voor villa’s van twee bouwlagen (R+1) met souterrain. Of u kiest een villa van de ontwikkelaar: er zijn twee typen, met vier of vijf suites, als halfvrijstaande of vrijstaande villa. Elke villa heeft een privézwembad en een tuin.',
        'Binnen de residentie voorziet de ontwikkelaar in een café-restaurant, een fitnessruimte, een beauty- en spa-ruimte, een supermarkt en een kids club. In de omgeving liggen de Amerikaanse school van Marrakech, een Atacadão-hypermarkt op ongeveer twee minuten en verschillende luxehotels. Het centrum van Marrakech ligt op ongeveer een kwartier rijden.',
        'De ontwikkelaar publiceert geen prijzen. Wij vragen de actuele kavellijst, de villaprijzen en de bouwvoorwaarden voor u op. Vóór aankoop controleren wij de eigendomstitel, de vergunningen en, bij een villa, het bouw- en betalingsschema.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Palmeraie)' },
        { label: 'Type', waarde: 'Villakavels en villa’s' },
        { label: 'Kavels', waarde: '118 kavels, circa 400–690 m² (volgens de ontwikkelaar)' },
        { label: 'Villa’s', waarde: '4 of 5 suites, privézwembad en tuin' },
        { label: 'Bouwvorm', waarde: 'Halfvrijstaand of vrijstaand, R+1' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Afgesloten en beveiligd domein',
        'Café-restaurant',
        'Fitnessruimte',
        'Beauty- en spa-ruimte',
        'Supermarkt',
        'Kids club',
        'Villa’s met privézwembad en tuin',
      ],
      woningtypen: [
        { type: 'Villakavel', details: 'Circa 400–690 m², voor een villa van twee bouwlagen (R+1) met souterrain' },
        { type: 'Villa — 4 suites', details: 'Privézwembad en tuin; plattegronden beschikbaar, oppervlakte en prijs op aanvraag' },
        { type: 'Villa — 5 suites', details: 'Privézwembad en tuin; plattegronden beschikbaar, oppervlakte en prijs op aanvraag' },
      ],
      ligging:
        'Atlas Signature ligt volgens de ontwikkelaar in de Palmeraie van Marrakech, tussen de golfbanen en met zicht op het Atlasgebergte. Op het luchtbeeld in de brochure grenst het domein aan de Route de Ouarzazate. De Amerikaanse school van Marrakech en luxehotels liggen in de buurt, Atacadão op ongeveer twee minuten en het centrum van Marrakech op ongeveer vijftien minuten.',
      mapsQuery: 'Palmeraie, Marrakech, Marokko',
      bron: 'https://atlassignature.ma/',
      partner,
      bronnen: [
        { url: 'https://atlassignature.ma/', soort: 'online', gecontroleerd, notitie: 'Projectsite van Lys Immo: kavels 400–690 m², villa’s, voorzieningen, masterplan. Adres op de site: Route Fès, Palmeraie.' },
        { url: 'https://atlassignature.ma/terrains-pour-villa-a-marrakech/', soort: 'online', gecontroleerd, notitie: '118 kavels vanaf 400 m².' },
        { url: 'https://atlassignature.ma/villa-titree-a-vendre-a-marrakech/', soort: 'online', gecontroleerd, notitie: 'Villa’s met 4 of 5 suites, jumelées en isolées, privézwembad en tuin; plattegronden.' },
        { url: 'https://atlassignature.ma/wp-content/uploads/2026/09/Brochure-Atlas-Siganture.pdf', soort: 'online', gecontroleerd, notitie: 'Brochure: 118 kavels voor villa’s R+1 jumelées met souterrain; noemt “360 m² à 690 m²” (website: vanaf 400 m²) → 400–690 gepubliceerd. Luchtbeeld: grenst aan Route de Ouarzazate.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plan-de-masse.jpg`, 'Masterplan van Atlas Signature met de genummerde kavels'),
        plan(`${d}-plattegrond-villa-4-suites-begane-grond.jpg`, 'Villa met 4 suites: begane grond (3D-weergave)'),
        plan(`${d}-plattegrond-villa-4-suites-verdieping.jpg`, 'Villa met 4 suites: verdieping (3D-weergave)'),
        plan(`${d}-plattegrond-villa-5-suites-begane-grond.jpg`, 'Villa met 5 suites: begane grond (3D-weergave)'),
        plan(`${d}-plattegrond-villa-5-suites-verdieping.jpg`, 'Villa met 5 suites: verdieping (3D-weergave)'),
      ],
    };
  })(),

  // ── AKENZA GOLF RESORT — Marrakech, zuidzijde ─────────────────────────────
  (() => {
    const d = 'akenza-golf-resort/akenza-golf-resort-marrakech';
    const g = [
      render(`${d}-sfeerbeeld-villa.jpg`, 'Sfeerbeeld van een villa aan de golfbaan (de kavel wordt zonder woning verkocht)'),
      render(`${d}-sfeerbeeld-golf-atlas.jpg`, 'Sfeerbeeld van een golfbaan met het Atlasgebergte op de achtergrond'),
      render(`${d}-sfeerbeeld-villa-tuin.jpg`, 'Sfeerbeeld van een villa met tuin en zwembad (voorbeeld)'),
      render(`${d}-sfeerbeeld-interieur.jpg`, 'Sfeerbeeld van een woonkamer met uitzicht op de golfbaan (voorbeeld)'),
    ];
    return {
      slug: 'akenza-golf-resort',
      naam: 'Akenza Golf Resort',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      types: ['Villakavels'],
      kort: 'Golfresort ten zuiden van Marrakech met 150 villakavels met eigen titel, in vier fasen, met restaurants en cafés binnen het domein en de luchthaven op ongeveer een kwartier.',
      intro:
        'Akenza Golf Resort is een woondomein rond een golfbaan ten zuiden van Marrakech. Volgens de ontwikkelaar omvat het 150 kavels met een eigen titel (titre foncier) voor de bouw van villa’s, verdeeld over vier fasen. U koopt een kavel en laat daarop uw eigen villa bouwen. Maghreb Estates begeleidt u bij de keuze van een kavel, de controle van de papieren en de aankoop.',
      omschrijving: [
        'Het masterplan toont kavels rond de golfbaan, verdeeld over vier fasen, en een hotel binnen het domein. Volgens de ontwikkelaar komen er restaurants en cafés in de residentie. Supermarkten, winkelcentra, golfbanen en bekende hotels liggen in de omgeving.',
        'De villabeelden in de galerij zijn sfeerimpressies van de ontwikkelaar: zo zou een villa op een kavel eruit kunnen zien. Bij de kavel hoort geen woning. Kavelmaten, prijzen en bouwvoorschriften publiceert de ontwikkelaar niet; wij vragen ze per fase voor u op.',
        'Vóór aankoop controleren wij de titel van de kavel, de bouwvoorschriften en de planning voor wegen en nutsvoorzieningen. Zo weet u waar u aan begint voordat u een kavel reserveert.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (zuidzijde)' },
        { label: 'Type', waarde: 'Villakavels met titre foncier (volgens de ontwikkelaar)' },
        { label: 'Omvang', waarde: '150 kavels in 4 fasen (volgens de ontwikkelaar)' },
        { label: 'Omgeving', waarde: 'Golfresort' },
        { label: 'Bereikbaarheid', waarde: 'Circa 15 min. naar de luchthaven, 18 min. naar het centrum' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Gelegen in een golfresort',
        'Restaurants en cafés binnen het domein',
        'Kavels met eigen titel (titre foncier, volgens de ontwikkelaar)',
        'Supermarkten en winkelcentra in de omgeving',
      ],
      woningtypen: [
        { type: 'Villakavel', details: 'Met titre foncier (volgens de ontwikkelaar); oppervlakte en prijs per kavel op aanvraag' },
      ],
      ligging:
        'Akenza Golf Resort ligt ten zuiden van Marrakech, aan de Route de Tahanaout, tussen de Route d’Amizmiz en de Route de l’Ourika. Volgens de ontwikkelaar ligt de luchthaven Marrakech-Menara op ongeveer vijftien minuten en het centrum op ongeveer achttien minuten. Het hotel Aqua Mirage, Argan Golf Resort en de Noria Golf Club liggen op enkele minuten rijden.',
      mapsQuery: 'Route de Tahanaout, Marrakech, Marokko',
      bron: 'https://lysimmoakenzagolfresortmarrakech.com/',
      partner,
      bronnen: [
        { url: 'https://lysimmoakenzagolfresortmarrakech.com/', soort: 'online', gecontroleerd, notitie: 'Projectsite van Lys Immo: 150 getitelde kavels, 4 fasen, ligging, masterplan. Villa- en golfbeelden zijn sfeerbeelden; golfbal-stockfoto niet gebruikt. Kavelmaten en prijzen niet gepubliceerd.' },
        { url: 'https://lysimmoakenzagolfresortmarrakech.com/wp-content/uploads/2026/10/PLAN-DE-MASSE-Akenza-1.pdf', soort: 'online', gecontroleerd, notitie: 'Masterplan.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plan-de-masse.jpg`, 'Masterplan van Akenza Golf Resort met golfbaan, hotel en kavels'),
        plan(`${d}-plan-tranche-1.jpg`, 'Kavelplan van de eerste fase'),
        plan(`${d}-situatiekaart.jpg`, 'Situatiekaart met de afstanden tot de luchthaven en golfbanen'),
      ],
    };
  })(),
];
