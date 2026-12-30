import { LINKS } from '../config';

export const nl = {
  lang: 'nl',
  meta: {
    title: 'Climate Classic 18 juni 2027 | Fietstocht voor het klimaat',
    description:
      'Fiets samen met duizenden anderen langs de ‘toekomstige’ kustlijn van Nederland. Climate Classic, vrijdag 18 juni 2027.',
  },
  ui: { skip: 'Ga naar de inhoud', menu: 'Menu', home: 'Cycling 4 Climate, naar de homepage', mainNav: 'Hoofdmenu' },
  nav: [
    {
      label: 'Informatie', href: LINKS.info,
      children: [
        { label: 'Deelnemersinformatie', href: LINKS.info },
        { label: 'Programma', href: LINKS.programme },
        { label: 'Locaties en vervoer', href: LINKS.travel },
        { label: 'Kleding', href: LINKS.clothing },
        { label: 'Bedrijventeams', href: LINKS.registerCompany },
        { label: 'Partners', href: LINKS.partners },
        { label: 'Mediakit', href: LINKS.mediakit },
        { label: 'Veelgestelde vragen', href: LINKS.faq },
        { label: 'Reglement', href: LINKS.rules },
      ],
    },
    {
      label: 'Routes', href: LINKS.routes,
      children: [
        { label: 'Alle routes', href: LINKS.routes },
        { label: 'Pelotonstocht 100 km', href: LINKS.peloton },
        { label: 'Inspiratieroute 40 km', href: LINKS.inspiration },
      ],
    },
    { label: 'Klimaatbelofte', href: LINKS.pledge, children: [] },
    {
      label: 'Ons goede doel', href: LINKS.goal,
      children: [
        { label: 'Over Trees for All', href: LINKS.goal },
        { label: 'Donatie toolkit', href: LINKS.toolkit },
      ],
    },
    { label: 'Contact', href: LINKS.contact, children: [] },
  ],
  register: 'Inschrijven',
  donateNow: 'Doneer nu!',
  donate: 'Niet fietsen, wel doneren? Klik hier!',
  heroDate: 'Vrijdag 18 juni 2027',
  heroText:
    'Fiets samen met duizenden anderen langs de ‘toekomstige’ kustlijn van Nederland. De kustlijn die ontstaat als de zeespiegel verder stijgt door klimaatopwarming.',
  heroAlts: [
    'Wielrenners van achteren op een landweg bij zonsopkomst, met de klimaatstrepen over het asfalt',
    'Fietsers in het gras langs een dijk, met de klimaatstrepen over de horizon',
    'Groep wielrenners op een fietspad, met de klimaatstrepen achter zich aan',
  ],
  together: {
    title: 'Samen fietsen we voor meer klimaatactie',
    text: 'De vorige eeuw steeg de zeespiegel al met 20 centimeter. Deze eeuw dreigt daar nog eens tot 2,5 meter bij te komen*. Dat moeten we koste wat kost voorkomen. Jij draagt bij door mee te fietsen, een Klimaatbelofte te doen en je te laten sponsoren voor Trees for All.',
    source: '* Bron: Klimaatscenario’s KNMI',
  },
  how: {
    title: 'Zo werkt het',
    steps: [
      { icon: '/img/step1.png', title: 'Kies jouw afstand', text: 'Met 4 afstanden en 3 startplaatsen is er voor iedereen een passende tocht. Iedereen finisht samen in De Bilt.' },
      { icon: '/img/step2.png', title: 'Doe een Klimaatbelofte', text: 'Verandering begint bij jezelf. Bij je inschrijving kies je één stevige klimaatbelofte uit zes thema’s: wat ga jij doen voor het klimaat?' },
      { icon: '/img/step3.png', title: 'Help bomen planten', text: 'Dit jaar zamelen we zoveel mogelijk geld in voor Trees for All, dat bossen plant en herstelt.' },
    ],
  },
  dist: {
    title: 'Voor iedereen een passende afstand',
    text: 'Kies uit 40, 100, 125 of 250 km. Start in Groningen, Breda of De Bilt en finish samen met alle andere deelnemers bij het KNMI in De Bilt.',
    newLabel: 'Nieuw dit jaar:',
    newText: 'de pelotonstocht van 100 km, waarin je samen in één groot, begeleid peloton fietst.',
    regSelf: 'Schrijf je nu zelf in! >',
    regCompany: 'Schrijf je bedrijf nu in! >',
    groups: [
      {
        start: 'Start in Breda',
        routes: [{ km: '125', name: 'Breda – De Bilt', tag: '', href: LINKS.routes }],
      },
      {
        start: 'Start in Groningen',
        routes: [{ km: '250', name: 'Groningen – De Bilt', tag: '', href: LINKS.routes }],
      },
      {
        start: 'Start in De Bilt',
        routes: [
          { km: '40', name: 'Inspiratieroute', tag: '', href: LINKS.inspiration },
          { km: '100', name: 'Pelotonstocht', tag: 'NIEUW', href: LINKS.peloton },
          { km: '125', name: 'Ronde De Bilt', tag: '', href: LINKS.routes },
          { km: '250', name: 'Ronde De Bilt via Zwolle', tag: '', href: LINKS.routes },
        ],
      },
    ],
  },
  pledge: {
    title: 'Verandering begint bij jezelf, doe een Klimaatbelofte!',
    text: 'Vorig jaar kon je kiezen uit heel veel beloftes. Dit jaar houden we het eenvoudig: zes thema’s, elk met één stevige belofte. Voedsel, wonen, mobiliteit, geld & verzekeringen, vakantie en het opruimen van je historische uitstoot. Welke belofte doe jij?',
    more: 'Lees meer',
    examples: 'VOORBEELDEN VAN KLIMAATBELOFTES',
    items: [
      { text: 'Voor de herfst ga ik de spouwmuren van mijn huis na-isoleren. Hiervoor vraag ik in april 2027 4 offertes aan.', who: 'Thirza' },
      { text: 'Ik word in maart 2027 lid van een politieke partij en zet me in om hun lokale programma te vergroenen.', who: 'Remco' },
      { text: 'Ik ga in 2027 elk kwartaal 5 klimaatgesprekken voeren met vrienden, collega’s of kennissen.', who: 'Joost' },
      { text: 'Ik onderzoek de duurzaamheidsprestaties van mijn pensioenfonds en deel mijn bevindingen met mijn collega’s.', who: 'Monique' },
      { text: 'Ik eet en drink in 2027 alle weekdagen volledig plantaardig.', who: 'Joyce' },
      { text: 'In 2027 ga ik elke dinsdag en donderdag op de fiets naar mijn werk.', who: 'Herman' },
    ],
  },
  pod: {
    title: 'De Klimaatfietsers',
    text: 'Met trots presenteren wij onze podcast De Klimaatfietsers, waarin klimaatwetenschap en wielrenners samenkomen. Judith Smits, journalist en lange afstandsfietser, gaat samen met klimaatwetenschapper Leo Meyer in gesprek met fietsende klimaatwetenschappers en -ondernemers over het klimaat. En natuurlijk over fietsen!',
    spotify: 'Of zoek op ‘De Klimaatfietsers’ op Spotify.',
    cta: 'Luister hier alle afleveringen',
    alt: 'De Klimaatfietsers, de podcast van de Climate Classic',
  },
  storiesTitle: 'Bekijk de verhalen van deelnemers',
  quotes: [
    { text: 'Ik ben bang dat dit probleem nog erger moet worden voordat mensen beseffen dat dit een echt probleem is.', who: 'Eva, data scientist en klimaatactivist' },
    { text: '20 jaar geleden was het gewoon een grafiekje, nu voel je dat grafiekje waarheid worden.', who: 'Ivo, belangenbehartiger' },
  ],
  impression: { title: 'Impressie editie 2026', cta: 'Bekijk de foto’s' },
  partners: { title: 'DE CLIMATE CLASSIC WORDT MEDE MOGELIJK GEMAAKT DOOR:', more: 'Bekijk onze partners' },
  cta: {
    title: 'Tijd om in actie te komen!',
    text: 'Klimaatverandering is hier en nu. Het beste moment om in actie te komen was gisteren, maar ook vandaag is perfect! Fiets mee, doe een klimaatbelofte en doneer voor meer natuur via Trees for All.',
  },
  stripes: {
    text: 'De strepen die je hier op de achtergrond ziet geven de wereldwijde temperatuurverandering weer sinds 1850.',
    link: 'Klik hier voor meer info',
  },
  footer: {
    mission:
      'Onze missie is duurzaamheid leuk maken met fiets-evenementen, bewustwording rond de klimaatcrisis vergroten én laten zien hoe we zelf impact kunnen maken.',
    linksTitle: 'LINKS',
    links: [
      { label: 'Contact', href: LINKS.contact },
      { label: 'Veelgestelde vragen', href: LINKS.faq },
      { label: 'Reglement', href: LINKS.rules },
      { label: 'Webshop', href: LINKS.webshop },
      { label: 'Partner worden', href: LINKS.partner },
      { label: 'Over ons', href: LINKS.about },
      { label: 'Cycling 4 Climate', href: LINKS.c4c },
    ],
    contactTitle: 'CONTACT',
    newsletter: { title: 'NIEUWSBRIEF', text: 'Meld je aan om als eerste op de hoogte te blijven van nieuwe evenementen!', name: 'Naam', email: 'E-mailadres', send: 'Versturen' },
    privacy: 'Privacy- & cookiebeleid',
    copyright: '© Stichting Cycling 4 Climate',
  },
};

export type Content = typeof nl;
