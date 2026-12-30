import { LINKS } from '../config';
import type { Content } from './nl';

// Only the homepage exists in English; the menu links go to the Dutch pages.
export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Climate Classic 18 June 2027 | Cycle ride for the climate',
    description:
      'Ride together with thousands of others along the ‘future’ coastline of the Netherlands. Climate Classic, Friday 18 June 2027.',
  },
  ui: { skip: 'Skip to content', menu: 'Menu', home: 'Cycling 4 Climate, go to the homepage', mainNav: 'Main menu' },
  nav: [
    {
      label: 'Information', href: LINKS.info,
      children: [
        { label: 'Participant information (NL)', href: LINKS.info },
        { label: 'Programme (NL)', href: LINKS.programme },
        { label: 'Locations and travel (NL)', href: LINKS.travel },
        { label: 'Clothing (NL)', href: LINKS.clothing },
        { label: 'Company teams (NL)', href: LINKS.registerCompany },
        { label: 'Partners (NL)', href: LINKS.partners },
        { label: 'Media kit (NL)', href: LINKS.mediakit },
        { label: 'FAQ (NL)', href: LINKS.faq },
        { label: 'Regulations (NL)', href: LINKS.rules },
      ],
    },
    {
      label: 'Routes', href: LINKS.routes,
      children: [
        { label: 'All routes (NL)', href: LINKS.routes },
        { label: 'Peloton ride 100 km (NL)', href: LINKS.peloton },
        { label: 'Inspiration route 40 km (NL)', href: LINKS.inspiration },
      ],
    },
    { label: 'Climate pledge', href: LINKS.pledge, children: [] },
    {
      label: 'Our charity', href: LINKS.goal,
      children: [
        { label: 'About Trees for All (NL)', href: LINKS.goal },
        { label: 'Donation toolkit (NL)', href: LINKS.toolkit },
      ],
    },
    { label: 'Contact', href: LINKS.contact, children: [] },
  ],
  register: 'Register',
  donateNow: 'Donate now!',
  donate: 'Not cycling, but want to donate? Click here!',
  heroDate: 'Friday 18 June 2027',
  heroText:
    'Ride together with thousands of others along the ‘future’ coastline of the Netherlands: the coastline that appears if sea levels keep rising because of global warming.',
  heroAlts: [
    'Cyclists seen from behind on a country road at sunrise, with the climate stripes across the tarmac',
    'Cyclists riding past a grassy bank, with the climate stripes across the horizon',
    'Group of cyclists on a cycle path, trailing the climate stripes behind them',
  ],
  together: {
    title: 'Together we ride for more climate action',
    text: 'Last century sea levels already rose by 20 centimetres. This century they could rise by up to another 2.5 metres*. We must prevent that at all costs. You contribute by riding along, making a Climate Pledge and getting sponsored for Trees for All.',
    source: '* Source: KNMI climate scenarios',
  },
  how: {
    title: 'How it works',
    steps: [
      { icon: '/img/step1.png', title: 'Choose your distance', text: 'With 4 distances and 3 start locations there is a suitable ride for everyone. Everyone finishes together in De Bilt.' },
      { icon: '/img/step2.png', title: 'Make a Climate Pledge', text: 'Change starts with yourself. When you register you choose one solid climate pledge from six themes: what will you do for the climate?' },
      { icon: '/img/step3.png', title: 'Help plant trees', text: 'This year we are raising as much money as possible for Trees for All, which plants and restores forests.' },
    ],
  },
  dist: {
    title: 'A distance for everyone',
    text: 'Choose 40, 100, 125 or 250 km. Start in Groningen, Breda or De Bilt and finish together with all other participants at the KNMI in De Bilt.',
    newLabel: 'New this year:',
    newText: 'the 100 km peloton ride, where you ride together in one big, escorted peloton.',
    regSelf: 'Register yourself now! >',
    regCompany: 'Register your company now! >',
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
          { km: '40', name: 'Inspiration route', tag: '', href: LINKS.inspiration },
          { km: '100', name: 'Peloton ride', tag: 'NEW', href: LINKS.peloton },
          { km: '125', name: 'De Bilt loop', tag: '', href: LINKS.routes },
          { km: '250', name: 'De Bilt loop via Zwolle', tag: '', href: LINKS.routes },
        ],
      },
    ],
  },
  pledge: {
    title: 'Change starts with yourself: make a Climate Pledge!',
    text: 'Last year you could choose from a great many pledges. This year we keep it simple: six themes, each with one solid pledge. Food, housing, mobility, money & insurance, holidays and cleaning up your historical emissions. Which pledge will you make?',
    more: 'Read more',
    examples: 'EXAMPLES OF CLIMATE PLEDGES',
    items: [
      { text: 'Before autumn I will add insulation to my cavity walls. I will ask for 4 quotes in April 2027.', who: 'Thirza' },
      { text: 'In March 2027 I will join a political party and work to make its local programme greener.', who: 'Remco' },
      { text: 'In 2027 I will hold 5 climate conversations every quarter with friends, colleagues or acquaintances.', who: 'Joost' },
      { text: 'I will look into the sustainability performance of my pension fund and share my findings with my colleagues.', who: 'Monique' },
      { text: 'In 2027 I will eat and drink fully plant-based on all weekdays.', who: 'Joyce' },
      { text: 'In 2027 I will cycle to work every Tuesday and Thursday.', who: 'Herman' },
    ],
  },
  pod: {
    title: 'De Klimaatfietsers',
    text: 'We proudly present our podcast De Klimaatfietsers (in Dutch), where climate science meets cycling. Journalist and long-distance cyclist Judith Smits and climate scientist Leo Meyer talk with cycling climate scientists and entrepreneurs about the climate. And of course about cycling!',
    spotify: 'Or search for ‘De Klimaatfietsers’ on Spotify.',
    cta: 'Listen to all episodes here',
    alt: 'De Klimaatfietsers, the Climate Classic podcast',
  },
  storiesTitle: 'Stories from participants',
  quotes: [
    { text: 'I am afraid this problem has to get even worse before people realise it is a real problem.', who: 'Eva, data scientist and climate activist' },
    { text: '20 years ago it was just a graph; now you feel that graph coming true.', who: 'Ivo, advocate' },
  ],
  impression: { title: 'Impression of the 2026 edition', cta: 'View the photos' },
  partners: { title: 'THE CLIMATE CLASSIC IS MADE POSSIBLE BY:', more: 'See our partners' },
  cta: {
    title: 'Time to take action!',
    text: 'Climate change is here and now. The best time to take action was yesterday, but today is perfect too! Ride along, make a climate pledge and donate for more nature through Trees for All.',
  },
  stripes: {
    text: 'The stripes in the background show global temperature change since 1850.',
    link: 'Click here for more info',
  },
  footer: {
    mission:
      'Our mission is to make sustainability fun with cycling events, raise awareness of the climate crisis and show how we can make an impact ourselves.',
    linksTitle: 'LINKS',
    links: [
      { label: 'Contact', href: LINKS.contact },
      { label: 'FAQ', href: LINKS.faq },
      { label: 'Regulations', href: LINKS.rules },
      { label: 'Webshop', href: LINKS.webshop },
      { label: 'Become a partner', href: LINKS.partner },
      { label: 'About us', href: LINKS.about },
      { label: 'Cycling 4 Climate', href: LINKS.c4c },
    ],
    contactTitle: 'CONTACT',
    newsletter: { title: 'NEWSLETTER', text: 'Sign up to be the first to hear about new events!', name: 'Name', email: 'Email address', send: 'Submit' },
    privacy: 'Privacy & cookie policy',
    copyright: '© Stichting Cycling 4 Climate',
  },
};
