# Aanbodinventaris aanbodpartners (intern)

Peildatum: **9 december 2026**. Dit bestand staat buiten `src/` en `public/` en wordt niet gepubliceerd.
Bezoekers zien geen partnernamen, bronnen, controledata of interne notities. Die staan per project in
`src/data/projectenHonest.ts`, `projectenLys.ts` en `projectenLamine.ts` (velden `partner` en `bronnen`).

## Werkwijze en spelregels op de site

- **Voorraad.** Bij geen enkel nieuw project is de voorraad bevestigd (`voorraadBevestigd` staat niet aan).
  Elke pagina toont daarom "Beschikbaarheid niet bevestigd. Vraag de actuele beschikbaarheid op." Het intranet
  toont "Beschikbaarheid opvragen". Zet `voorraadBevestigd: true` pas als de partner de stock schriftelijk heeft
  bevestigd.
- **Unitpagina's.** Er zijn geen unitpagina's gemaakt. Bij geen enkel project zijn unitnummer, kenmerken en
  prijs betrouwbaar aan elkaar gekoppeld.
- **Prijzen.** Overal "Op aanvraag", behalve bij Honest Prestige 2. Daar publiceert de ontwikkelaar zelf
  "vanaf 1.590.000 MAD" en circa 27.000 MAD/m². Er zijn geen interne basisprijzen, vergoedingen of
  EUR-omrekeningen gebruikt.
- **Beelden.** Lokaal in `src/assets/aanbod/<slug>/`. Renders hebben het label *artist impression*.
  Vervangen gaat zo: zet een nieuw bestand met dezelfde naam neer. Voor een nieuwe naam pas je de regel in
  het projectbestand aan (`render()`, `foto()` of `plan()` uit `src/data/aanbodFoto.ts`). Ontbreekt een
  bestand, dan stopt de build met de melding "Aanbodfoto ontbreekt".
- **Talen.** De nieuwe projecten staan alleen in het Nederlands. Ze verschijnen niet onder /en/, /fr/ of /ar/
  en krijgen geen hreflang. Voor een vertaling voeg je het project toe aan `projectContent` in
  `src/data/projectenVertaling.ts`; dan verschijnt het vanzelf in die talen.
- **Dar Bouazza en Bouskoura** vallen onder stad `casablanca`; de plaats staat in `wijk` en in het kenmerk Stad.
- **Contactlinks** vullen het contactformulier vooraf in (`vraag=beschikbaarheid` of `vraag=bezichtiging`).

## 1. Honest Signature / Honest Groupe (Marrakech, Guéliz)

Niet verwarren met Zahra Signature (WIDWALLS). Honest Prestige en Prestige 2 zijn bewust apart gehouden.

| Project | Op de site | Materiaal | Nog ontbrekend |
|---|---|---|---|
| **Honest Prestige** | `/aanbod/marrakech/honest-prestige/`. Appartementen en handelsruimten; R+5 met 2 kelderlagen; 84 appartementen, 7 duplexen, 10 handelsruimten (volgens de ontwikkelaar); in aanbouw | 10 renders, 8 plannen (verdiepingen, studio, appartementtypen, duplex, handel) | Actuele stock en prijzen; oppervlakten per beschikbare unit (de website noemt 53–146 m², de oudere brochure 53–78 m², daarom niet gepubliceerd); opleverdatum |
| **Honest Prestige 2** | `/aanbod/marrakech/honest-prestige-2/`. 130 appartementen, 14 duplexen, 6 handelsruimten; vanaf 1.590.000 MAD; circa 27.000 MAD/m²; oplevering gepland juni 2028 (volgens de ontwikkelaar) | 13 renders, 4 plannen (duplex C1–C3, handel) | Stock met unitnummers (Mubawab toont 10 units zonder nummer, dus geen unitpagina's); plannen van de gewone appartementen; betaalschema ter bevestiging |

Bronnen (online, gecontroleerd 2026-12-09):
- honestsignature.com: `/honest-prestige/`, `/prestige-2/`, de brochure en het lastenboek (PDF).
- De eigen promotorpagina van de ontwikkelaar op Mubawab (Prestige 2).

honestgroupe.com weigert geautomatiseerde toegang (403) en is niet gebruikt.

## 2. WIDWALLS / Zahra Signature — **niet geplaatst**

De ontvangen brochures en de prijslijst van 2 december staan niet in de werkmap. Ook online is er niets
betrouwbaars: geen officiële projectsite gevonden, en de Avito-advertenties zijn afgeschermd.
Aanpak zodra de bestanden er zijn:
- De lijst van 2 december telt 22 appartementen en 3 duplexen, terwijl het totaal 23 zegt. Maak geen 23e
  appartement aan en vraag de partner om opheldering.
- Behandel de lijst als een gedateerde bron (2 december) en niet als actuele stock. Op de site komt
  "Prijs op aanvraag" of een officiële vanafprijs met bron en datum.
- Unitpagina's alleen als unitnummer, kenmerken en prijs per regel kloppen en de partner de stock bevestigt.

## 3. Lys Immo (Lys Immobilier, Casablanca)

Alle 9 projecten op lysimmobilier.com zijn bekeken; er zijn er 5 geplaatst.

| Project | Op de site | Materiaal | Nog ontbrekend |
|---|---|---|---|
| **Océanid Résidence** (Dar Bouazza) | `/aanbod/casablanca/oceanid-residence/`. Studio’s en appartementen met 1–3 slaapkamers; 5 typen van 36–91 m²; masterplan met 20 gebouwen R+4/R+5 | 4 renders, 5 typeplannen (3D), masterplan, situatiekaart | Prijzen, stock, oplevering, aantal units per fase, oppervlakten van de handelsruimten |
| **Lilia Flores** (Dar Bouazza) | `/aanbod/casablanca/lilia-flores/`. 6 gebouwen van 3 verdiepingen; 77 appartementen van 40–105 m²; 33 winkels; typen Iris, Jasmine en Lys | 3 renders, 3 typeplannen, situatiekaart | Prijzen, stock, oplevering |
| **CityZen Bouskoura** | `/aanbod/casablanca/city-zen-bouskoura/`. 15 ha; 302 kavels van 200–400 m² voor halfvrijstaande villa’s of rijwoningen; geplande voorzieningen | Masterplanrender, voorbeeldvilla | Prijzen, beschikbare kavels per fase, bouwvoorschriften (COS/CUS, hoogte), titelstatus, realisatie van de voorzieningen |
| **Atlas Signature** (Marrakech, Palmeraie) | `/aanbod/marrakech/atlas-signature/`. 118 villakavels van 400–690 m² (de brochure zegt 360–690; de website vanaf 400, en dat is gepubliceerd); villa’s met 4 of 5 suites, privézwembad en tuin | 6 renders, plan de masse, 4 villaplannen (3D) | Prijzen van kavels en villa’s, villaoppervlakten, stock, bouwtermijn villa’s. Exacte ligging: de site noemt Route Fès, het luchtbeeld de Route de Ouarzazate |
| **Akenza Golf Resort** (Marrakech, Route de Tahanaout) | `/aanbod/marrakech/akenza-golf-resort/`. 150 getitelde villakavels in 4 fasen in een golfresort | 4 sfeerbeelden (gelabeld), plan de masse, plan fase 1, situatiekaart | Kavelmaten, prijzen, bouwvoorschriften, planning golfbaan en hotel, nutsvoorzieningen |

Bronnen (online, gecontroleerd 2026-12-09):
- lysimmobilier.com: projectpagina's en de brochures Océanid, Lilia Flores en CityZen (PDF).
- atlassignature.ma: home, `/terrains-pour-villa-a-marrakech/`, `/villa-titree-a-vendre-a-marrakech/` en de brochure.
- lysimmoakenzagolfresortmarrakech.com: home en het plan de masse (PDF).

Niet gebruikt: algemene stockfoto's (spa, gym, moskee, klaslokaal, supermarkt, golfbal).

**Niet geplaatst:**
- **Lilia Beach** (Dar Bouazza, 130 villakavels): volgens de eigen brochure al voor 95% verkocht. Alleen plaatsen
  als de partner beschikbare kavels bevestigt.
- **Abraj Al Mouhit**: sociale of economische woningbouw met koperseisen; valt buiten onze doelgroep.
- **Lotissement Ismailia** (Berrechid): kavels voor hotel, kantoor of handel, met te weinig gegevens.
- **Atlas Luxury Living**: weinig gegevens en alleen sfeerbeelden. Mogelijk overlap met Atlas Signature; eerst
  bij Lys navragen of het een apart project is.

## 4. Groupe Lamine (Lamine Immobilier, Marrakech)

**Samenwerking en contractstatus worden nog afgestemd.** De teksten presenteren Maghreb Estates niet als
exclusieve of officieel erkende verkooppartner. Er staat alleen dat wij de beschikbaarheid opvragen en de
koper begeleiden.

| Project | Op de site | Materiaal | Nog ontbrekend |
|---|---|---|---|
| **L’Hermitage Guéliz** | `/aanbod/marrakech/lhermitage-gueliz/`. Studio’s in het hogere segment; binnen- en buitenzwembad, jacuzzi, fitness, conciërge, parking op 2 niveaus; modelappartement | 3 renders | Oppervlakten, prijzen, stock, oplevering, plattegronden |
| **Jnane El Ali Guéliz** | `/aanbod/marrakech/jnane-el-ali-gueliz/`. Appartementen rond een grote tuin; 2 buiten- en 2 overdekte zwembaden, 2 jacuzzi’s, 2 fitnessruimten, speeltuin | 3 renders, 2 echte foto's (binnenhof, speeltuin) | Bouwstatus (de foto's suggereren dat het gebouwd is; niet bevestigd), typen, oppervlakten, prijzen, stock |
| **Le Pavillon Guéliz 1** | `/aanbod/marrakech/le-pavillon-gueliz-1/`. Binnenhof, binnen- en buitenzwembad, fitness, conciërge | 6 renders | Typen, oppervlakten, prijzen, stock, oplevering |
| **Le Pavillon Guéliz 2** | `/aanbod/marrakech/le-pavillon-gueliz-2/`. Idem, plus jacuzzi | 6 renders | Idem |
| **Le Mirage Guéliz** | `/aanbod/marrakech/le-mirage-gueliz/`. Zwembaden, verwarmde jacuzzi, fitness, conciërge; afstanden uit de brochure | 6 renders | Typen, oppervlakten, prijzen, stock, oplevering |
| **Terre d’Atlas** | `/aanbod/marrakech/terre-datlas/`. 10 ha; villakavels van 500–800 m²; 2 overdekte zwembaden, padel, multisport, supérette; voorbeeldvilla | 4 renders | Prijzen, beschikbare kavels, bouwvoorschriften, titelstatus |

Bronnen (online, gecontroleerd 2026-12-09):
- lamine-immobilier.com: de projectpagina's, de brochures (L’Hermitage, Jnane El Ali, Le Pavillon, Le Mirage en
  Terre d’Atlas) en vijf technische omschrijvingen.

De afwerking op de site komt uit die technische omschrijvingen. Die zijn voor de vijf Guéliz-projecten
identiek; merknamen zijn niet overgenomen.

Niet gebruikt:
- De interieurfoto's: het is in alle brochures dezelfde modelwoning.
- Het gedeelde luchtbeeld van Pavillon 1 en 2.
- De introtekst van Jnane El Ali, die een kopie is van L’Hermitage.
- `Entre-1.webp` van Terre d’Atlas, dat beschadigd is.

## 5. Micke / Oussama — **niet geplaatst**

Deze contactpersonen zijn niet de ontwikkelaar en worden ook niet zo gepresenteerd.
- **Jardin de Bali**: alleen te vinden op advertentiesites van derden. Er is geen officiële bron, ontwikkelaar,
  ligging of materiaal dat betrouwbaar aan dit project te koppelen is.
- **Gemeubileerd appartement van 76 m² in Guéliz**: er is geen ontvangen materiaal in de werkmap en het object
  is niet eenduidig te identificeren. Losse foto's zijn niet op gevoel aan een project gekoppeld.

Nodig: officiële brochure of verkoopdossier, naam van de ontwikkelaar of eigenaar, adres of residentie,
eigen foto's met datum, prijs met bron, en bij het appartement de titel of het eigendomsbewijs.

## 6. Keya en BNG — **overgeslagen op verzoek**

Op verzoek overgeslagen ("keya en bng hoeven niet"). Er is niets van deze partijen op de site gezet.

## Wat de partners nog moeten aanleveren (alle projecten)

1. Een actuele stocklijst met unitnummers, typen, oppervlakten, verdieping en prijs, met datum.
2. Een bevestiging dat wij de prijzen mogen tonen, of de officiële vanafprijs.
3. Opleverdatum of bouwstatus per fase.
4. Ontbrekende plattegronden: L’Hermitage, Jnane, Pavillon, Mirage, Terre d’Atlas, Prestige 2 (gewone typen).
5. Bij kavels: titel of TF, bouwvoorschriften en de vergunning van de verkaveling.
