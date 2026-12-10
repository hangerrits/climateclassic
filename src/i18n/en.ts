import { LINKS } from '../config';
import type { Content } from './nl';

export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Climate Classic 18 June 2027 | Cycle ride for the climate',
    description:
      'Ride together with thousands of others along the ‘future’ coastline of the Netherlands. Climate Classic, Friday 18 June 2027.',
  },
  ui: { skip: 'Skip to content', menu: 'Menu', home: 'Cycling 4 Climate, go to the homepage' },
  nav: [
    { label: 'Information', href: '#informatie' },
    { label: 'Routes', href: '#routes' },
    { label: 'Climate pledge', href: '#klimaatbelofte' },
    { label: 'Our charity', href: '#goede-doel' },
    { label: 'Contact', href: '#contact' },
  ],
  register: 'Register',
  donate: 'Not cycling, but want to donate? Click here!',
  heroDate: 'Friday 18 June 2027',
  heroText:
    'Ride together with thousands of others along the ‘future’ coastline of the Netherlands: the coastline that appears if sea levels keep rising because of global warming.',
  heroAlt: 'Cyclists on the dyke during the Climate Classic, with the climate stripes across the horizon',
  goal: {
    kicker: 'OUR CHARITY',
    title: 'Our charity for 2027',
    text: 'We will announce soon which charity we ride for in 2027.',
  },
  route: {
    kicker: 'ROUTE',
    title: 'Route of the Climate Classic 2027',
    text: 'Last century sea levels already rose by 20 centimetres. This century they could rise by another 2.5 metres*. We must prevent that at all costs. You can help by riding along, making a Climate Pledge and getting sponsored to raise donations for charity!',
    source: '* Source: KNMI climate scenarios',
    mapAlt: 'Map of the Netherlands with the Climate Classic routes',
  },
  pod: {
    title: 'De Klimaatfietsers',
    text: 'We proudly present our new podcast De Klimaatfietsers, where climate science meets cycling. Journalist and long-distance cyclist Judith Smits talks with climate scientist Leo Meyer to cycling climate scientists and entrepreneurs about the climate. And of course about cycling!',
    spotify: 'Or search for ‘De Klimaatfietsers’ on Spotify!',
    cta: 'Listen to all episodes here!',
    alt: 'De Klimaatfietsers, the Climate Classic podcast',
  },
  how: {
    kicker: 'IMPRESSION OF THE 2025 EDITION',
    title: 'How it works',
    steps: [
      { icon: '/img/step1.png', title: 'Choose your distance', text: 'With 7 different routes there is a distance for everyone to join the Climate Classic.' },
      { icon: '/img/step2.png', title: 'Make a Climate Pledge', text: 'Change starts with yourself. When you register we ask you to make a Climate Pledge: what will you do for the climate?' },
      { icon: '/img/step3.png', title: 'Get sponsored', text: 'Raise sponsor money for our 2027 charity and make a difference together.' },
    ],
  },
  dist: {
    title: 'A distance for everyone',
    text: 'Riding the full 375 km is not for everyone, so we also offer shorter distances. That way there is a suitable challenge for everyone. New this year is the 100 km route in Groningen!',
    regSelf: 'Register yourself now! >',
    regCompany: 'Register your company now! >',
    routes: [
      { km: '125', name: 'Breda – De Bilt', start: 'Start in Breda', tag: '', img: '/img/r125.jpg' },
      { km: '375', name: 'Breda – Groningen', start: 'Start in Breda', tag: '', img: '/img/r375.jpg' },
      { km: '40', name: 'De Bilt – De Bilt', start: 'Start in De Bilt', tag: 'INSPIRATION ROUTE', img: '/img/r40.jpg' },
      { km: '100', name: 'De Bilt – De Bilt', start: 'Start in De Bilt', tag: 'LOOP', img: '/img/r100.jpg' },
      { km: '175', name: 'De Bilt – De Bilt', start: 'Start in De Bilt', tag: 'LOOP', img: '/img/r175.jpg' },
      { km: '250', name: 'De Bilt – Groningen', start: 'Start in De Bilt', tag: '', img: '/img/r250.jpg' },
      { km: '100', name: 'Groningen – Groningen', start: 'Start in Groningen', tag: 'LOOP', img: '/img/r100g.jpg' },
    ],
  },
  pledge: {
    title: 'Change starts with yourself: make a Climate Pledge!',
    text: 'This year we have revived a familiar part of the Climate Classic: the Climate Pledges! To monitor the impact of all pledges, we link them to existing challenges, such as a month of vegetarian eating through the Veggie Challenge, or other concrete actions that contribute to a more sustainable planet. Which sustainable challenge will you take on?',
    items: [
      { text: 'In 2026 I will cycle to work every Tuesday and Thursday', who: 'Herman' },
      { text: 'Before autumn I will add insulation to my cavity walls. I will ask for 4 quotes in April 2026.', who: 'Thirza' },
      { text: 'In March 2026 I will join a political party and work to make its local programme greener', who: 'Remco' },
      { text: 'In 2026 I will hold 5 climate conversations every quarter with friends, colleagues or acquaintances', who: 'Joost' },
      { text: 'I will look into the sustainability performance of my pension fund and share my findings with my colleagues', who: 'Monique' },
      { text: 'In 2026 I will eat and drink fully plant-based on all weekdays', who: 'Joyce' },
    ],
    stories: 'See the stories of participants',
  },
  quotes: [
    { text: 'I am afraid this problem has to get even worse before people realise it is a real problem.', who: 'Eva – Data scientist and climate activist' },
    { text: '20 years ago it was just a graph; now you feel that graph coming true.', who: 'Ivo – Advocate' },
  ],
  cta: {
    title: 'Time to take action!',
    text: 'The only way we can help the planet is by taking action. Register, make a Climate Pledge and ride for charity.',
  },
  partners: { title: 'THE CLIMATE CLASSIC IS MADE POSSIBLE BY:', note: 'Partners for 2027 to follow' },
  stripes: {
    text: 'The stripes in the background show global temperature change since 1850.',
    link: 'Click here for more info',
  },
  footer: {
    mission:
      'Our mission is to make sustainability fun with cycling events, raise awareness of the climate crisis and show how we can make an impact ourselves.',
    linksTitle: 'LINKS',
    links: [
      { label: 'Contact', href: '#contact' },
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
    copyright: '© 2026 Donker Solutions',
  },
};
