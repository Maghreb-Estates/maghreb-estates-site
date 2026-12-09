// ============================================================================
// AANBOD VAN GROUPE LAMINE (Lamine Immobilier, Marrakech)
//
// LET OP: samenwerking en contractstatus worden nog afgestemd. Presenteer
// Maghreb Estates NIET als exclusieve of officieel erkende verkooppartner.
// De teksten zeggen daarom alleen dat wij de beschikbaarheid opvragen en de
// koper begeleiden; de partnernaam staat niet publiek op de site.
//
// Bron: lamine-immobilier.com (projectpagina's), de brochures en de
// technische omschrijvingen ("fiche des équipements") die daar online staan.
// Peildatum 2026-12-09.
//
// - Vijf appartementencomplexen in Guéliz (L'Hermitage, Jnane El Ali,
//   Le Pavillon 1, Le Pavillon 2, Le Mirage) + villakavels Terre d'Atlas.
// - Le Pavillon 1 en 2 blijven aparte projecten (zoals de ontwikkelaar ze
//   voert, met eigen beelden en een eigen technische omschrijving). Het gedeelde
//   luchtbeeld is weggelaten.
// - Interieurfoto's in de brochures zijn bij alle Guéliz-projecten dezelfde
//   modelwoning en worden daarom bij geen enkel project gebruikt.
// - Geen prijzen, oppervlakten, slaapkamers of opleverdata gepubliceerd door
//   de bron → niets daarvan verzonnen; "Op aanvraag". Voorraad onbevestigd.
// - Jnane El Ali: twee echte foto's (binnenhof, speeltuin), de rest renders.
//   Bouwstatus niet bevestigd → niet als "opgeleverd" vermelden.
// ============================================================================

import type { Project } from './projecten';
import { render, foto } from './aanbodFoto';

const gecontroleerd = '2026-12-09';
const partner = 'Groupe Lamine (Lamine Immobilier) — samenwerking nog in afstemming';
const site = 'https://lamine-immobilier.com';

/** Afwerking volgens de technische omschrijving; identiek voor de vijf Guéliz-projecten. */
const afwerking =
  'Volgens de technische omschrijving van de ontwikkelaar krijgen de appartementen marmer (Crema Marfil) in woonkamer, keuken en hal, laminaatparket in de slaapkamers, een ingerichte keuken met een werkblad van zwart marmer, kookplaat, oven en afzuigkap, en centrale airconditioning (warm en koud) met mechanische ventilatie. De ramen zijn van zwart aluminium met elektrische rolluiken en glazen balustrades, en de slaapkamers hebben ingebouwde kasten.';

const afwerkingVoorzieningen = [
  'Ingerichte keuken met marmeren werkblad en inbouwapparatuur',
  'Centrale airconditioning (warm en koud) en mechanische ventilatie',
  'Marmeren vloeren in de leefruimten, parket in de slaapkamers',
  'Elektrische rolluiken en glazen balustrades',
];

const liggingGueliz = (naam: string) =>
  `${naam} ligt in Guéliz, de moderne wijk van Marrakech met restaurants, winkels, scholen en kantoren. Op de kaart in de brochure liggen het Hôpital Militaire Avicenne, het Institut Français, het Lycée Victor Hugo en winkelcentrum Carré Eden in de buurt.`;

const bronFiche = (bestand: string) => ({
  url: `${site}/wp-content/uploads/2025/09/${bestand}`,
  soort: 'online' as const,
  gecontroleerd,
  notitie: 'Technische omschrijving (afwerking en installaties). Merknamen niet overgenomen.',
});

export const lamineProjecten: Project[] = [
  // ── L'HERMITAGE — Guéliz ──────────────────────────────────────────────────
  (() => {
    const d = 'lhermitage-gueliz/lhermitage-gueliz-marrakech';
    const g = [
      render(`${d}-binnenhof-zwembad.jpg`, 'Binnenhof met zwembad en palmen van L’Hermitage in Guéliz'),
      render(`${d}-gevel.jpg`, 'Straatgevel van L’Hermitage met het Atlasgebergte op de achtergrond'),
      render(`${d}-zicht-binnenhof.jpg`, 'Uitzicht vanaf een balkon op de binnenhof met zwembad'),
    ];
    return {
      slug: 'lhermitage-gueliz',
      naam: 'L’Hermitage Guéliz',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ["Studio's"],
      kort: 'Studio’s in een afgesloten residentie in Guéliz, met een binnen- en buitenzwembad, jacuzzi, fitness, conciërge en ondergrondse parkeergarage.',
      intro:
        'L’Hermitage is een afgesloten en beveiligde residentie in Guéliz, het moderne centrum van Marrakech. De ontwikkelaar presenteert het project als een residentie met studio’s in het hogere segment. Maghreb Estates vraagt de actuele beschikbaarheid voor u op en begeleidt u bij de dossiercontrole en de aankoop.',
      omschrijving: [
        'De gebouwen staan rond een binnenhof met palmen en een zwembad. Daarnaast heeft de residentie een overdekt zwembad, een jacuzzi, een fitnessruimte, groen aangelegde terrassen en een conciërgedienst. De parkeergarage ligt ondergronds, op twee niveaus. De residentie wordt dag en nacht bewaakt door beveiligers en camera’s.',
        afwerking,
        'De ontwikkelaar heeft een modelappartement dat op afspraak te bezoeken is. Oppervlakten, prijzen en de opleverdatum worden niet gepubliceerd; wij vragen ze voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Studio’s' },
        { label: 'Opzet', waarde: 'Afgesloten residentie, 24 uur per dag bewaakt' },
        { label: 'Parkeren', waarde: 'Ondergronds, op twee niveaus' },
        { label: 'Modelwoning', waarde: 'Te bezoeken op afspraak (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Buitenzwembad in de binnenhof',
        'Overdekt zwembad en jacuzzi',
        'Fitnessruimte',
        'Conciërgedienst',
        'Groen aangelegde terrassen en tuin',
        'Ondergrondse parkeergarage op twee niveaus',
        'Bewaking door beveiligers en camera’s, 24/7',
        ...afwerkingVoorzieningen,
      ],
      woningtypen: [{ type: 'Studio', details: 'Oppervlakte, verdieping en prijs op aanvraag' }],
      ligging: `${liggingGueliz('L’Hermitage')} Volgens de brochure ligt een bushalte op enkele passen, liggen winkels en scholen op ongeveer twee minuten, het treinstation op ongeveer vijf minuten en de faculteiten geneeskunde en wetenschappen op ongeveer tien minuten.`,
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      bron: `${site}/lhermitage/`,
      partner,
      bronnen: [
        { url: `${site}/lhermitage/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: voorzieningen, modelappartement.' },
        { url: `${site}/wp-content/uploads/2025/08/Brochure-LHermitage-Gueliz.pdf`, soort: 'online', gecontroleerd, notitie: 'Brochure: “des studios haut de gamme”, voorzieningen, ligging. Interieurfoto’s gedeeld met andere Lamine-projecten → niet gebruikt.' },
        bronFiche('equipements-appartement-hermitage-gueliz-1.pdf'),
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── JNANE EL ALI — Guéliz ─────────────────────────────────────────────────
  (() => {
    const d = 'jnane-el-ali-gueliz/jnane-el-ali-gueliz-marrakech';
    const g = [
      render(`${d}-zwembad-binnenhof.jpg`, 'Zwembad in de tuin van Jnane El Ali in Guéliz'),
      render(`${d}-luchtbeeld.jpg`, 'Luchtbeeld van de gebouwen van Jnane El Ali rond de binnentuinen'),
      render(`${d}-straatbeeld.jpg`, 'Straatbeeld bij de entree van Jnane El Ali'),
      foto(`${d}-foto-binnenhof.jpg`, 'Foto van de binnenhof van Jnane El Ali met speeltuin en zwembad'),
      foto(`${d}-foto-speeltuin.jpg`, 'Foto van de kinderspeeltuin in de binnenhof van Jnane El Ali'),
    ];
    return {
      slug: 'jnane-el-ali-gueliz',
      naam: 'Jnane El Ali Guéliz',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen'],
      kort: 'Appartementen in een afgesloten residentie in Guéliz rond een grote tuin, met twee buitenzwembaden, twee overdekte zwembaden, jacuzzi’s, fitness en een speeltuin.',
      intro:
        'Jnane El Ali is een afgesloten en beveiligde woonresidentie in Guéliz, Marrakech. De gebouwen liggen rond een grote aangelegde tuin met zwembaden en een kinderspeeltuin. Maghreb Estates vraagt de actuele beschikbaarheid voor u op en begeleidt u bij de dossiercontrole en de aankoop.',
      omschrijving: [
        'Volgens de brochure heeft de residentie twee buitenzwembaden, twee overdekte zwembaden, twee jacuzzi’s en twee fitnessruimten, verdeeld over het project. De tuin met terrassen is bedoeld als plek om te ontspannen en elkaar te ontmoeten, en er is een speelplek voor kinderen. De entrees zijn ontworpen door een interieurarchitect. Bewoners parkeren ondergronds, op twee niveaus.',
        afwerking,
        'Twee foto’s van de ontwikkelaar tonen de aangelegde binnenhof met speeltuin; de overige beelden zijn visualisaties. De actuele bouwstatus, de beschikbare appartementen en de prijzen vragen wij voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Appartementen' },
        { label: 'Opzet', waarde: 'Afgesloten residentie rond een grote tuin' },
        { label: 'Zwembaden', waarde: '2 buiten, 2 overdekt, 2 jacuzzi’s (volgens de ontwikkelaar)' },
        { label: 'Parkeren', waarde: 'Ondergronds, op twee niveaus' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Twee buitenzwembaden',
        'Twee overdekte zwembaden en twee jacuzzi’s',
        'Twee fitnessruimten',
        'Kinderspeeltuin',
        'Aangelegde tuin met terrassen',
        'Ondergrondse parkeergarage op twee niveaus',
        'Bewaking door beveiligers en camera’s, 24/7',
        ...afwerkingVoorzieningen,
      ],
      woningtypen: [{ type: 'Appartement', details: 'Indeling, oppervlakte en prijs op aanvraag' }],
      ligging: liggingGueliz('Jnane El Ali'),
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      bron: `${site}/jnane-el-ali/`,
      partner,
      bronnen: [
        { url: `${site}/jnane-el-ali/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: voorzieningen. Introtekst op de site is gekopieerd van L’Hermitage → niet gebruikt. DSC-foto’s = echte foto’s; bouwstatus niet bevestigd.' },
        { url: `${site}/wp-content/uploads/2025/08/Brochure-Jnane-El-Ali-Gueliz.pdf`, soort: 'online', gecontroleerd, notitie: 'Brochure: 2 buiten- en 2 overdekte zwembaden, 2 jacuzzi’s, 2 fitnessruimten, parking 2 niveaus, ligging.' },
        bronFiche('equipements-appartement-jnane-el-ali-gueliz.pdf'),
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── LE PAVILLON GUÉLIZ 1 ──────────────────────────────────────────────────
  (() => {
    const d = 'le-pavillon-gueliz-1/le-pavillon-gueliz-1-marrakech';
    const g = [
      render(`${d}-gevel-groen.jpg`, 'Gevel van Le Pavillon Guéliz 1 aan een groene strook'),
      render(`${d}-binnenhof.jpg`, 'Binnenhof van Le Pavillon Guéliz 1 met waterpartij'),
      render(`${d}-binnenhof-fontein.jpg`, 'Binnenhof met fontein en zitplekken'),
      render(`${d}-straatgevel.jpg`, 'Straatgevel van Le Pavillon Guéliz 1 met winkelpuien'),
      render(`${d}-gevel-avond.jpg`, 'Le Pavillon Guéliz 1 bij avond'),
      render(`${d}-straatgevel-avond.jpg`, 'Straatgevel van Le Pavillon Guéliz 1 bij avond'),
    ];
    return {
      slug: 'le-pavillon-gueliz-1',
      naam: 'Le Pavillon Guéliz 1',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen'],
      kort: 'Appartementen in een afgesloten residentie in Guéliz met binnenhof, buiten- en binnenzwembad, fitness, conciërge en ondergrondse parkeergarage.',
      intro:
        'Le Pavillon Guéliz 1 is een afgesloten en beveiligde woonresidentie in Guéliz, Marrakech. Het is de eerste van twee Pavillon-residenties die de ontwikkelaar apart aanbiedt. Maghreb Estates vraagt de actuele beschikbaarheid voor u op en begeleidt u bij de dossiercontrole en de aankoop.',
      omschrijving: [
        'De appartementen liggen rond een binnenhof met groen en water. Volgens de ontwikkelaar heeft de residentie een buitenzwembad, een overdekt zwembad, een fitnessruimte, een conciërgedienst en een ondergrondse parkeergarage op twee niveaus. De residentie wordt dag en nacht bewaakt. De gemeenschappelijke ruimten zijn ontworpen door een interieurarchitect.',
        afwerking,
        'De ontwikkelaar heeft een modelappartement dat op afspraak te bezoeken is. Oppervlakten, prijzen en de opleverdatum worden niet gepubliceerd; wij vragen ze voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Appartementen' },
        { label: 'Opzet', waarde: 'Afgesloten residentie met binnenhof' },
        { label: 'Parkeren', waarde: 'Ondergronds, op twee niveaus' },
        { label: 'Modelwoning', waarde: 'Te bezoeken op afspraak (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Buitenzwembad',
        'Overdekt zwembad',
        'Fitnessruimte',
        'Conciërgedienst',
        'Binnenhof met groen en terrassen',
        'Ondergrondse parkeergarage op twee niveaus',
        'Bewaking door beveiligers en camera’s, 24/7',
        ...afwerkingVoorzieningen,
      ],
      woningtypen: [{ type: 'Appartement', details: 'Indeling, oppervlakte en prijs op aanvraag' }],
      ligging: `${liggingGueliz('Le Pavillon Guéliz 1')} Le Pavillon 2, Le Mirage en L’Hermitage van dezelfde ontwikkelaar liggen in dezelfde buurt.`,
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      bron: `${site}/le-pavillon-1/`,
      partner,
      bronnen: [
        { url: `${site}/le-pavillon-1/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: voorzieningen, modelappartement, 8 renders (luchtbeeld gedeeld met Pavillon 2 → niet gebruikt).' },
        { url: `${site}/wp-content/uploads/2025/08/Brochure-Le-Pavillon-Gueliz.pdf`, soort: 'online', gecontroleerd, notitie: 'Gezamenlijke brochure Le Pavillon: voorzieningen, interieurarchitect, ligging.' },
        bronFiche('equipements-appartement-pavillon-gueliz-1.pdf'),
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── LE PAVILLON GUÉLIZ 2 ──────────────────────────────────────────────────
  (() => {
    const d = 'le-pavillon-gueliz-2/le-pavillon-gueliz-2-marrakech';
    const g = [
      render(`${d}-hoekgevel.jpg`, 'Hoekgevel van Le Pavillon Guéliz 2'),
      render(`${d}-binnenhof-zwembad.jpg`, 'Binnenhof van Le Pavillon Guéliz 2 met zwembad'),
      render(`${d}-gevel-groen.jpg`, 'Gevel van Le Pavillon Guéliz 2 aan een groene strook'),
      render(`${d}-straatgevel.jpg`, 'Straatgevel van Le Pavillon Guéliz 2 met winkelpuien'),
      render(`${d}-hoekgevel-avond.jpg`, 'Hoekgevel van Le Pavillon Guéliz 2 bij avond'),
      render(`${d}-straatgevel-avond.jpg`, 'Straatgevel van Le Pavillon Guéliz 2 bij avond'),
    ];
    return {
      slug: 'le-pavillon-gueliz-2',
      naam: 'Le Pavillon Guéliz 2',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen'],
      kort: 'Appartementen in een afgesloten residentie in Guéliz met buiten- en binnenzwembad, jacuzzi, fitness, conciërge en ondergrondse parkeergarage.',
      intro:
        'Le Pavillon Guéliz 2 is een afgesloten en beveiligde woonresidentie in Guéliz, Marrakech, en de tweede Pavillon-residentie die de ontwikkelaar apart aanbiedt. Maghreb Estates vraagt de actuele beschikbaarheid voor u op en begeleidt u bij de dossiercontrole en de aankoop.',
      omschrijving: [
        'De appartementen liggen rond een binnenhof met een buitenzwembad. Daarnaast noemt de ontwikkelaar een overdekt zwembad, een jacuzzi, een volledig uitgeruste fitnessruimte, een conciërgedienst en een ondergrondse parkeergarage op twee niveaus. De residentie wordt dag en nacht bewaakt.',
        afwerking,
        'De ontwikkelaar heeft een modelappartement dat op afspraak te bezoeken is. Oppervlakten, prijzen en de opleverdatum worden niet gepubliceerd; wij vragen ze voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Appartementen' },
        { label: 'Opzet', waarde: 'Afgesloten residentie met binnenhof' },
        { label: 'Parkeren', waarde: 'Ondergronds, op twee niveaus' },
        { label: 'Modelwoning', waarde: 'Te bezoeken op afspraak (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Buitenzwembad in de binnenhof',
        'Overdekt zwembad en jacuzzi',
        'Fitnessruimte',
        'Conciërgedienst',
        'Ondergrondse parkeergarage op twee niveaus',
        'Bewaking door beveiligers en camera’s, 24/7',
        ...afwerkingVoorzieningen,
      ],
      woningtypen: [{ type: 'Appartement', details: 'Indeling, oppervlakte en prijs op aanvraag' }],
      ligging: `${liggingGueliz('Le Pavillon Guéliz 2')} Le Pavillon 1, Le Mirage en L’Hermitage van dezelfde ontwikkelaar liggen in dezelfde buurt.`,
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      bron: `${site}/le-pavillon-2/`,
      partner,
      bronnen: [
        { url: `${site}/le-pavillon-2/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: voorzieningen incl. jacuzzi, modelappartement, renders (gedeeld luchtbeeld niet gebruikt).' },
        { url: `${site}/wp-content/uploads/2025/08/Brochure-Le-Pavillon-Gueliz.pdf`, soort: 'online', gecontroleerd, notitie: 'Gezamenlijke brochure Le Pavillon.' },
        bronFiche('equipements-appartement-pavillon-gueliz-2.pdf'),
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── LE MIRAGE — Guéliz ────────────────────────────────────────────────────
  (() => {
    const d = 'le-mirage-gueliz/le-mirage-gueliz-marrakech';
    const g = [
      render(`${d}-gevels-avond.jpg`, 'Gevels van Le Mirage in Guéliz bij avond'),
      render(`${d}-binnenhof-zwembad.jpg`, 'Binnenhof van Le Mirage met zwembad en ligbedden'),
      render(`${d}-entree.jpg`, 'Entree van de residentie Le Mirage'),
      render(`${d}-straatgevel.jpg`, 'Straatgevel van Le Mirage met terrassen op de begane grond'),
      render(`${d}-straatbeeld.jpg`, 'Straatbeeld langs Le Mirage'),
      render(`${d}-gevel-hoog.jpg`, 'Gevel van Le Mirage met balkons'),
    ];
    return {
      slug: 'le-mirage-gueliz',
      naam: 'Le Mirage Guéliz',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      wijk: 'Guéliz',
      types: ['Appartementen'],
      kort: 'Appartementen in een afgesloten residentie in Guéliz met buiten- en binnenzwembad, verwarmde jacuzzi, fitness, conciërge en ondergrondse parkeergarage.',
      intro:
        'Le Mirage is een afgesloten en beveiligde woonresidentie in Guéliz, Marrakech, met ruime en lichte appartementen. Maghreb Estates vraagt de actuele beschikbaarheid voor u op en begeleidt u bij de dossiercontrole en de aankoop.',
      omschrijving: [
        'Volgens de brochure hebben bewoners toegang tot een buitenzwembad, een overdekt zwembad, een verwarmde jacuzzi en een fitnessruimte. Er is een conciërgedienst, er zijn groen aangelegde terrassen en een tuin, en de parkeergarage ligt ondergronds op twee niveaus. De residentie wordt dag en nacht bewaakt.',
        afwerking,
        'De ontwikkelaar heeft een modelappartement dat op afspraak te bezoeken is. Oppervlakten, prijzen en de opleverdatum worden niet gepubliceerd; wij vragen ze voor u op. Vóór aankoop controleren wij de eigendomstitel, het koopcontract en de betalingsvoorwaarden.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (Guéliz)' },
        { label: 'Type', waarde: 'Appartementen' },
        { label: 'Opzet', waarde: 'Afgesloten residentie, 24 uur per dag bewaakt' },
        { label: 'Parkeren', waarde: 'Ondergronds, op twee niveaus' },
        { label: 'Modelwoning', waarde: 'Te bezoeken op afspraak (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Buitenzwembad',
        'Overdekt zwembad en verwarmde jacuzzi',
        'Fitnessruimte',
        'Conciërgedienst',
        'Groen aangelegde terrassen en tuin',
        'Ondergrondse parkeergarage op twee niveaus',
        'Bewaking door beveiligers en camera’s, 24/7',
        ...afwerkingVoorzieningen,
      ],
      woningtypen: [{ type: 'Appartement', details: 'Indeling, oppervlakte en prijs op aanvraag' }],
      ligging: `${liggingGueliz('Le Mirage')} Volgens de brochure ligt een bushalte op enkele passen, liggen winkels en scholen op ongeveer twee minuten, het treinstation op ongeveer vijf minuten en de faculteiten geneeskunde en wetenschappen op ongeveer tien minuten. Le Pavillon en L’Hermitage liggen in dezelfde buurt.`,
      mapsQuery: 'Guéliz, Marrakech, Marokko',
      bron: `${site}/le-mirage/`,
      partner,
      bronnen: [
        { url: `${site}/le-mirage/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: voorzieningen, modelappartement, 3 renders.' },
        { url: `${site}/wp-content/uploads/2026/05/Brochure-le-Mirage.pdf`, soort: 'online', gecontroleerd, notitie: 'Brochure (mei 2026): voorzieningen incl. verwarmde jacuzzi en conciërgerie, ligging met afstanden, renders.' },
        bronFiche('equipements-appartement-le-mirage-gueliz.pdf'),
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),

  // ── TERRE D'ATLAS — villakavels, Marrakech ────────────────────────────────
  (() => {
    const d = 'terre-datlas/terre-datlas-marrakech';
    const g = [
      render(`${d}-voorbeeldvilla.jpg`, 'Voorbeeld van een villa op een kavel in Terre d’Atlas'),
      render(`${d}-entree.jpg`, 'Entree van het afgesloten domein Terre d’Atlas'),
      render(`${d}-overdekt-zwembad.jpg`, 'Overdekt zwembad met jacuzzi in Terre d’Atlas'),
      render(`${d}-speeltuin.jpg`, 'Speeltuin en groenzone binnen het domein'),
    ];
    return {
      slug: 'terre-datlas',
      naam: 'Terre d’Atlas',
      stad: 'marrakech',
      stadNaam: 'Marrakech',
      regio: 'Marrakech-Safi',
      types: ['Villakavels'],
      kort: 'Afgesloten domein van 10 hectare bij de Boulevard Mohammed VI in Marrakech, met kavels van 500 tot 800 m² voor villa’s met uitzicht op het Atlasgebergte.',
      intro:
        'Terre d’Atlas is een afgesloten en beveiligd domein van ongeveer 10 hectare bij de Boulevard Mohammed VI in Marrakech. Volgens de ontwikkelaar omvat het kavels van 500 tot 800 m² voor villa’s, met uitzicht op het Atlasgebergte en straten met bomen. Maghreb Estates vraagt de beschikbare kavels voor u op en begeleidt u bij de controle van de papieren en de aankoop.',
      omschrijving: [
        'Binnen het domein voorziet de ontwikkelaar in twee overdekte zwembaden met jacuzzi’s, een fitnessruimte, een multisportveld en een padelbaan, een speeltuin, groenzones en een buurtsupermarkt. Het domein wordt dag en nacht bewaakt door beveiligers en camera’s.',
        'U koopt een kavel en laat daarop uw eigen villa bouwen. De ontwikkelaar heeft een voorbeeldvilla die op afspraak te bezoeken is. De villabeelden in de galerij zijn visualisaties; bij de kavel hoort geen woning.',
        'Prijzen, de actuele kavellijst en de bouwvoorschriften publiceert de ontwikkelaar niet; wij vragen ze voor u op. Vóór aankoop controleren wij de eigendomstitel van de kavel, de vergunning van de verkaveling en de bouwvoorschriften.',
      ],
      kenmerken: [
        { label: 'Stad', waarde: 'Marrakech (bij de Boulevard Mohammed VI)' },
        { label: 'Type', waarde: 'Villakavels' },
        { label: 'Kavels', waarde: 'Circa 500–800 m² (volgens de ontwikkelaar)' },
        { label: 'Terrein', waarde: 'Circa 10 hectare, afgesloten en bewaakt' },
        { label: 'Voorbeeldvilla', waarde: 'Te bezoeken op afspraak (volgens de ontwikkelaar)' },
        { label: 'Prijs', waarde: 'Op aanvraag' },
      ],
      voorzieningen: [
        'Twee overdekte zwembaden met jacuzzi’s',
        'Fitnessruimte',
        'Multisportveld en padelbaan',
        'Speeltuin',
        'Groenzones en straten met bomen',
        'Buurtsupermarkt',
        'Bewaking door beveiligers en camera’s, 24/7',
        'Uitzicht op het Atlasgebergte',
      ],
      woningtypen: [{ type: 'Villakavel', details: 'Circa 500–800 m²; beschikbaarheid en prijs per kavel op aanvraag' }],
      ligging:
        'Terre d’Atlas ligt in Marrakech, bij de Boulevard Mohammed VI. Volgens de brochure ligt de boulevard op ongeveer twee minuten, liggen winkels en scholen op ongeveer drie minuten, het waterpark Oasiria op ongeveer vijf minuten en de luchthaven en het treinstation op ongeveer tien minuten. Winkelcentrum Al Mazar en Argan Golf Resort staan op de kaart in de omgeving.',
      mapsQuery: 'Boulevard Mohammed VI, Marrakech, Marokko',
      bron: `${site}/terre-datlas/`,
      partner,
      bronnen: [
        { url: `${site}/terre-datlas/`, soort: 'online', gecontroleerd, notitie: 'Projectpagina: 10 ha, kavels 500–800 m², overdekt zwembad, fitness, padel, supérette, voorbeeldvilla. Beeld Entre-1.webp beschadigd → niet gebruikt.' },
        { url: `${site}/wp-content/uploads/2025/08/Brochure-terre-atlas-web.pdf`, soort: 'online', gecontroleerd, notitie: 'Brochure: 2 overdekte zwembaden, 2 jacuzzi’s, multisportveld, speeltuin, bewaking 24/7, ligging met afstanden.' },
      ],
      hero: g[0],
      thumb: g[0],
      galerij: g,
    };
  })(),
];
