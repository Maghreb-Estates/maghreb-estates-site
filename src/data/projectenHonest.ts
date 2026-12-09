// ============================================================================
// AANBOD VAN AANBODPARTNER HONEST SIGNATURE / HONEST GROUPE (Marrakech, Guéliz)
//
// Twee afzonderlijke projecten, bewust NIET samengevoegd: Honest Prestige en
// Honest Prestige 2 hebben elk een eigen gebouw, programma, planning en
// beeldmateriaal. Opgeleverde projecten van de ontwikkelaar (Harti, Luxury,
// Signature 1–3) staan niet in het aanbod.
//
// Bronnen (peildatum 2026-12-09, zie per project `bronnen`):
// - honestsignature.com: projectpagina's, galerijen, brochure en lastenboek
//   Honest Prestige (PDF's online).
// - Eigen promotorpagina van de ontwikkelaar op Mubawab (Honest Prestige 2):
//   prijs per m², vanafprijs, typen, betaalschema en geplande oplevering.
// - honestgroupe.com weigert geautomatiseerde toegang (403); niet gebruikt.
// NIET verwarren met Zahra Signature (WIDWALLS): dat is een andere ontwikkelaar
// en staat (nog) niet op de site.
//
// Beelden: renders en plannen van de ontwikkelaar, lokaal gehost. De
// zwembadrenders uit 2025 staan alleen bij Honest Prestige (op het dakterras
// van dat gebouw); ze worden niet gebruikt voor Prestige 2.
// Teksten zijn eigen herschrijvingen. Partnernaam niet publiek (geen developer-veld).
// Voorraad is niet bevestigd → de pagina toont "Vraag de actuele beschikbaarheid op".
// ============================================================================

import type { Project } from './projecten';
import { render, plan } from './aanbodFoto';

const gecontroleerd = '2026-12-09';

export const honestProjecten: Project[] = [
  // ── HONEST PRESTIGE — Marrakech, Guéliz ───────────────────────────────────
  (() => {
    const d = 'honest-prestige/honest-prestige-gueliz';
    const g = [
      render(`${d}-gevel-hoek.jpg`, 'Hoekgevel van Honest Prestige in Guéliz met terrassen en handelsruimten op de begane grond'),
      render(`${d}-gevel-straatzijde.jpg`, 'Straatgevel van Honest Prestige aan de Rue du Capitaine Arrigui'),
      render(`${d}-gebouw-kruispunt.jpg`, 'Honest Prestige op de hoek van twee straten in Guéliz'),
      render(`${d}-gevel-balkons.jpg`, 'Gevel van Honest Prestige met balkons op alle verdiepingen'),
      render(`${d}-zwembad-dakterras.jpg`, 'Zwembad met ligbedden en parasols op het dakterras'),
      render(`${d}-zwembad-ligbedden.jpg`, 'Zwembad op het dakterras van Honest Prestige'),
      render(`${d}-woonkamer.jpg`, 'Woonkamer met tv-wand en zithoek (voorbeeldinrichting)'),
      render(`${d}-woonkamer-marmer.jpg`, 'Woonkamer met marmeren wand en eethoek (voorbeeldinrichting)'),
      render(`${d}-eethoek-keuken.jpg`, 'Eethoek en open keuken (voorbeeldinrichting)'),
      render(`${d}-slaapkamer.jpg`, 'Slaapkamer met groot raam (voorbeeldinrichting)'),
    ];
    return {
      slug: 'honest-prestige',
      naam: 'Honest Prestige',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen', 'Handelsruimten'],
      kort: 'Residentie in aanbouw midden in Guéliz, naast Hôtel Les Ambassadeurs: studio’s, appartementen en duplexen met zwembad op het dakterras, fitnessruimte en tien handelsruimten.',
      intro:
        'Honest Prestige is een appartementengebouw in aanbouw aan de Rue du Capitaine Arrigui in Guéliz, de moderne binnenstad van Marrakech. Het gebouw heeft een begane grond, vijf verdiepingen en twee ondergrondse lagen. Volgens de ontwikkelaar telt het 84 appartementen, 7 duplexen en 10 handelsruimten. Maghreb Estates begeleidt u bij de keuze van een unit, de dossiercontrole en de aankoop.',
      omschrijving: [
        'Het gebouw staat op een hoek in het centrum van Guéliz, naast Hôtel Les Ambassadeurs. Winkelcentrum Carré Eden, het centrale postkantoor en de restaurants en winkels van Guéliz liggen op loopafstand. Het is een adres voor wie in de stad wil wonen, of een appartement zoekt op een centrale plek die ook voor verhuur goed bereikbaar is.',
        'Het programma bestaat uit studio’s, appartementen en duplexen. Op de begane grond en de mezzanine liggen de handelsruimten. Het dakterras krijgt volgens de plannen een zwembad met ligruimte. Daarnaast zijn er een fitnessruimte en een ontspanningsruimte. De twee kelderlagen zijn bestemd voor parkeren, met een gemotoriseerde poort.',
        'Volgens het lastenboek van de ontwikkelaar krijgen de appartementen aluminium schrijnwerk met dubbele beglazing en een keuken met een werkblad van kwarts of graniet en inbouwapparatuur van Bosch of een gelijkwaardig merk. In de gemeenschappelijke ruimten komt marmer. De toegang is beveiligd en elke woning heeft een videofoon.',
        'De ontwikkelaar publiceert geen prijzen en geen actuele voorraad. De oppervlakte verschilt per type; de plattegronden hieronder laten de opzet zien. Wij vragen de beschikbaarheid, de prijzen en de stand van de bouw voor u op. Vóór de aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Studio’s, appartementen, duplexen en handelsruimten' },
        { label: 'Gebouw', waarde: 'Begane grond + 5 verdiepingen, 2 kelderlagen' },
        { label: 'Omvang', waarde: '84 appartementen, 7 duplexen, 10 handelsruimten (volgens de ontwikkelaar)' },
        { label: 'Status', waarde: 'In aanbouw (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Zwembad op het dakterras',
        'Fitnessruimte',
        'Ontspanningsruimte',
        'Twee ondergrondse parkeerlagen met gemotoriseerde poort',
        'Beveiligde toegang en videofoon',
        'Aluminium schrijnwerk met dubbele beglazing',
        'Keuken met werkblad van kwarts of graniet en inbouwapparatuur',
        'Marmer in de gemeenschappelijke ruimten',
        'Handelsruimten op de begane grond en mezzanine',
      ],
      woningtypen: [
        { type: 'Studio', details: 'Meerdere typen; oppervlakte per type op aanvraag' },
        { type: 'Appartement', details: 'Meerdere typen; oppervlakte per type op aanvraag' },
        { type: 'Duplex', details: '7 duplexen (volgens de ontwikkelaar); indeling en oppervlakte op aanvraag' },
        { type: 'Handelsruimte', details: '10 handelsruimten op de begane grond, deels met mezzanine' },
      ],
      ligging:
        'Honest Prestige ligt aan de Rue du Capitaine Arrigui in Guéliz, naast Hôtel Les Ambassadeurs. Winkelcentrum Carré Eden, het centrale postkantoor en de horeca en winkels van Guéliz liggen op loopafstand.',
      mapsQuery: 'Rue du Capitaine Arrigui, Guéliz, Marrakech',
      bron: 'https://www.honestsignature.com/honest-prestige/',
      partner: 'Honest Signature / Honest Groupe',
      bronnen: [
        { url: 'https://www.honestsignature.com/honest-prestige/', soort: 'online', gecontroleerd, notitie: 'Projectpagina met galerij (gevels, interieur, verdiepingen, studio’s, appartementen, duplex, handel). Website noemt appartementen 53–146 m²; brochure noemt 53–78 m² → oppervlakten niet gepubliceerd.' },
        { url: 'https://www.honestsignature.com/wp-content/uploads/2024/05/PLAQUETTE-HONEST-PRESTIGE-web.pdf', soort: 'online', gecontroleerd, notitie: 'Brochure met plattegronden per type.' },
        { url: 'https://www.honestsignature.com/wp-content/uploads/2024/05/Cahier-des-Charges-HONEST-prestige-3-1-3.pdf', soort: 'online', gecontroleerd, notitie: 'Lastenboek (afwerking).' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plattegrond-begane-grond-mezzanine.jpg`, 'Plattegrond begane grond en mezzanine met de handelsruimten'),
        plan(`${d}-plattegrond-eerste-verdieping.jpg`, 'Plattegrond van de eerste verdieping'),
        plan(`${d}-plattegrond-dakterras.jpg`, 'Plattegrond van het dakterras met zwembad'),
        plan(`${d}-plattegrond-studio-type-7.jpg`, 'Plattegrond studio type 7'),
        plan(`${d}-plattegrond-appartement-type-1.jpg`, 'Plattegrond appartement type 1'),
        plan(`${d}-plattegrond-appartement-type-5.jpg`, 'Plattegrond appartement type 5'),
        plan(`${d}-plattegrond-duplex-type-1.jpg`, 'Plattegrond duplex type 1 (twee niveaus)'),
        plan(`${d}-plattegrond-handelsruimten.jpg`, 'Overzicht van de handelsruimten met oppervlakten'),
      ],
    };
  })(),

  // ── HONEST PRESTIGE 2 — Marrakech, Guéliz ─────────────────────────────────
  (() => {
    const d = 'honest-prestige-2/honest-prestige-2-gueliz';
    const g = [
      render(`${d}-gevel-dag.jpg`, 'Gevel van Honest Prestige 2 met beplante terrassen en arcades op straatniveau'),
      render(`${d}-gevel-avond.jpg`, 'Honest Prestige 2 bij avond'),
      render(`${d}-binnenhof-zwembad.jpg`, 'Buitenzwembad met ligbedden en palmen op de begane grond'),
      render(`${d}-dakterras-openluchtbioscoop.jpg`, 'Dakterras met openluchtbioscoop en uitzicht over Marrakech'),
      render(`${d}-dakterras-lounge.jpg`, 'Loungeplekken op het dakterras met zicht op de Koutoubia'),
      render(`${d}-overdekt-zwembad.jpg`, 'Verwarmd binnenzwembad op de wellnessverdieping'),
      render(`${d}-sauna-jacuzzi.jpg`, 'Sauna en jacuzzi in de wellnessruimte'),
      render(`${d}-fitnessruimte.jpg`, 'Fitnessruimte met cardio- en krachttoestellen'),
      render(`${d}-entree-hal.jpg`, 'Entreehal met decoratieve verlichting'),
      render(`${d}-woonkamer-keuken.jpg`, 'Woonkamer met open keuken (voorbeeldinrichting)'),
      render(`${d}-eethoek-trap.jpg`, 'Eethoek met trap in een duplex (voorbeeldinrichting)'),
      render(`${d}-slaapkamer.jpg`, 'Slaapkamer (voorbeeldinrichting)'),
      render(`${d}-badkamer.jpg`, 'Badkamer met inloopdouche (voorbeeldinrichting)'),
    ];
    return {
      slug: 'honest-prestige-2',
      naam: 'Honest Prestige 2',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen', 'Handelsruimten'],
      kort: 'Nieuwbouw in het centrum van Guéliz: appartementen met 1 tot 3 slaapkamers en duplexen, met buitenzwembad, wellnessverdieping en een dakterras met openluchtbioscoop.',
      intro:
        'Honest Prestige 2 is een nieuwbouwresidentie in aanbouw in het centrum van Guéliz. Het is een apart project, los van Honest Prestige, met een eigen gebouw, eigen voorzieningen en een eigen planning. Volgens de ontwikkelaar omvat het 130 appartementen, 14 duplexen en 6 handelsruimten, verdeeld over drie blokken. Maghreb Estates begeleidt u bij de keuze, de dossiercontrole en de aankoop.',
      omschrijving: [
        'De voorzieningen liggen verspreid over het gebouw. Op de begane grond komt een buitenzwembad met tuin, ligbedden en palmen. De eerste kelderverdieping wordt een wellnessruimte met een tweede, verwarmd zwembad, een sauna, een jacuzzi, een fitnessruimte en aparte kleedruimtes voor mannen en vrouwen. Op het dak komt een terras met loungeplekken en een openluchtbioscoop.',
        'Op de tweede kelderverdieping krijgt elk appartement volgens de ontwikkelaar een eigen parkeerplaats met een eigen titel. Het aanbod bestaat uit appartementen met één, twee of drie slaapkamers, duplexen met één tot drie slaapkamers en handelsruimten op straatniveau. Op de plattegronden van blok C hebben de duplexen een eigen, onoverdekte buitenruimte op de begane grond.',
        'De ontwikkelaar noemt een prijs van 27.000 dirham per m² en een oplevering die gepland is voor juni 2028. Het betaalschema is 30% bij reservering, daarna 15% per zes maanden en 25% bij oplevering. Deze gegevens komen van de ontwikkelaar. Wij bevestigen per unit de actuele prijs, de beschikbaarheid en de voorwaarden voordat u een keuze maakt, en wij controleren het koopcontract en de betalingsroute.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Appartementen (1–3 slaapkamers), duplexen en handelsruimten' },
        { label: 'Omvang', waarde: '130 appartementen, 14 duplexen, 6 handelsruimten (volgens de ontwikkelaar)' },
        { label: 'Parkeren', waarde: 'Eigen parkeerplaats per appartement (volgens de ontwikkelaar)' },
        { label: 'Oplevering', waarde: 'Gepland in juni 2028 (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Vanaf 1.590.000 MAD (volgens de ontwikkelaar)' },
      ],
      voorzieningen: [
        'Buitenzwembad met tuin op de begane grond',
        'Verwarmd binnenzwembad',
        'Sauna en jacuzzi',
        'Fitnessruimte met aparte kleedruimtes voor mannen en vrouwen',
        'Dakterras met loungeplekken en openluchtbioscoop',
        'Eigen parkeerplaats per appartement op de tweede kelderverdieping',
        'Handelsruimten op straatniveau',
      ],
      woningtypen: [
        { type: 'Appartement — 1 slaapkamer', details: 'Circa 56–70 m²' },
        { type: 'Appartement — 2 slaapkamers', details: 'Circa 64–91 m²' },
        { type: 'Appartement — 3 slaapkamers', details: 'Vanaf circa 110 m²' },
        { type: 'Duplex — 1 tot 3 slaapkamers', details: 'Indeling en oppervlakte per duplex op aanvraag' },
        { type: 'Handelsruimte', details: 'Op straatniveau, deels met mezzanine; oppervlakte op aanvraag' },
      ],
      ligging:
        'Honest Prestige 2 ligt in het centrum van Guéliz, volgens de ontwikkelaar op ongeveer een minuut lopen van Place Plaza. Winkels, restaurants en kantoren liggen op loopafstand. Het precieze adres bespreken wij graag persoonlijk.',
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      prijsVanaf: { bedrag: 1590000, valuta: 'MAD', tekst: 'Vanaf 1.590.000 MAD' },
      prijsPerM2: { tekst: 'Circa 27.000 MAD per m² (volgens de ontwikkelaar)' },
      bron: 'https://www.honestsignature.com/prestige-2/',
      partner: 'Honest Signature / Honest Groupe',
      bronnen: [
        { url: 'https://www.honestsignature.com/prestige-2/', soort: 'online', gecontroleerd, notitie: 'Projectpagina: tellers 130 appartementen, 14 duplexen, 6 handelsruimten; galerij 2026/06 (interieur, exterieur, blokken A–C, voorzieningen). Hergebruikte zwembadrenders 2025/06 horen bij Honest Prestige en zijn hier niet gebruikt.' },
        { url: 'https://www.mubawab.ma/fr/p/4736/honest-prestige-2', soort: 'online', gecontroleerd, notitie: 'Promotorpagina van de ontwikkelaar: 27.000 DH/m², vanaf 1.590.000 DH (57 m², 1 slpk), typen en oppervlakten, betaalschema 30/15 per 6 mnd/25, oplevering gepland juni 2028. Bevat een lijst van 10 units met prijs, maar zonder unitnummers → geen unitpagina’s tot schriftelijke bevestiging.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
      plattegronden: [
        plan(`${d}-plattegrond-duplex-c1.jpg`, 'Plattegrond duplex C1 in blok C (begane grond en mezzanine)'),
        plan(`${d}-plattegrond-duplex-c2.jpg`, 'Plattegrond duplex C2 in blok C (begane grond en mezzanine)'),
        plan(`${d}-plattegrond-duplex-c3.jpg`, 'Plattegrond duplex C3 in blok C (begane grond en mezzanine)'),
        plan(`${d}-plattegrond-handelsruimten.jpg`, 'Plattegrond van handelsruimten (begane grond en mezzanine)'),
      ],
    };
  })(),
];
