import type { Project } from '../types';

export const projects: Project[] = [
  {
    title: 'Earshot',
    video: { kind: 'mp4', src: '/static/images/earshot-demo.mp4' },
    images: [
      {
        src: '/static/images/earshot-1-drag.webp',
        alt: 'Earshot selection marquee dragged over a paragraph in a PDF',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/earshot-2-reading.webp',
        alt: 'Earshot reading aloud with live yellow word highlight and menu controls',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/earshot-3-menu-popover.webp',
        alt: 'Earshot menu bar popover showing voice picker and 0.5x to 3x speed slider',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/earshot-4-onboarding.webp',
        alt: 'Earshot first-launch Screen Recording permissions onboarding screen',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/earshot-5-terminal.webp',
        alt: 'Earshot reading unselectable terminal output with live word highlighting',
        height: 484,
        width: 774,
      },
    ],
    description: [
      'Earshot is a free, on-device text-to-speech app for Mac. Drag a box over any text on your screen—PDFs, screenshots, Terminal output, Slack, or locked web pages—and it reads aloud with live word-by-word highlighting that tracks the window as it moves or scrolls.',
      'Built natively in Swift and AppKit/SwiftUI using Apple Vision for on-device OCR and Kokoro neural TTS on MLX (Apple Silicon), with zero cloud uploads, accounts, or subscriptions. Distributed via both the Mac App Store and a notarized Sparkle-updated DMG, alongside a Next.js + StyleX marketing site on Vercel.',
    ],
    tags: ['macos', 'swift', 'swiftui', 'mlx', 'ocr', 'next.js'],
    links: [
      { linkText: 'clickdragread.com', url: 'https://clickdragread.com/' },
      { linkText: 'brand guidelines', url: 'https://clickdragread.com/brand' },
      { linkText: 'download for mac', url: 'https://clickdragread.com/releases' },
    ],
  },
  {
    title: 'Loading Screenz',
    video: null,
    images: [
      {
        src: '/static/images/loading-screenz-desktop.webp',
        alt: 'Loading Screenz website thumbnail',
        height: 484,
        width: 860,
      },
      {
        src: '/static/images/loading-screenz-mobile-thumb.webp',
        alt: 'Loading Screenz mobile thumbnail',
        height: 484,
        width: 224,
      },
      {
        src: '/static/images/loading-screenz-popup.webp',
        alt: 'Loading Screenz extension popup controls',
        height: 484,
        width: 384,
      },
      {
        src: '/static/images/loading-screenz-store-1-loading-screen.webp',
        alt: 'Chrome Web Store screenshot: a loading screen playing over a page',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/loading-screenz-store-2-popup.webp',
        alt: 'Chrome Web Store screenshot: the toolbar popup',
        height: 484,
        width: 774,
      },
      {
        src: '/static/images/loading-screenz-store-3-lineup.webp',
        alt: 'Chrome Web Store screenshot: the built-in loading screens',
        height: 484,
        width: 774,
      },
    ],
    description: [
      'Loading Screenz is a Chrome extension that turns link clicks into classic video game loading screens and console startups: Halo, PlayStation 2, Xbox, GameCube, and more.',
      'Built on Manifest V3 with React and TypeScript, it bundles AV1-encoded clips, keeps a local IndexedDB library for your own videos, and uses a Y2K design system modeled on the original Xbox website. The companion marketing site is a Next.js app on Vercel.',
    ],
    tags: ['chrome extension', 'react', 'typescript', 'next.js', 'ffmpeg', 'design system'],
    links: [
      { linkText: 'loadingscreenz.com', url: 'https://www.loadingscreenz.com/' },
      { linkText: 'open repo', url: 'https://github.com/dbudimir/loading-screenz' },
    ],
  },
  {
    title: 'Squad',
    video: { kind: 'mp4', src: '/static/images/squad-mini-demo.mp4' },
    images: [{ src: '/static/images/squad-website.webp', alt: 'Squad website thumbnail', height: 242, width: 446 }],
    description: [
      'Squad is a full-featured SaaS product that makes it easier for small teams to stay on the same page, week-to-week.',
      'This is my first side business, designed to scale for thousands of users and generate recurring revenue.',
    ],
    tags: ['react', 'next.js', 'mongodb', 'wordpress', 'socket.io', 'stripe api'],
    links: [
      { linkText: 'squad.lol', url: 'https://squad.lol/' },
      { linkText: 'watch video', url: 'https://www.youtube.com/watch?v=e_f3XnWO2KA' },
    ],
  },
  {
    title: 'CUNY Architecture',
    video: null,
    images: [
      {
        src: '/static/images/ctarch-desktop.webp',
        alt: 'City Tech Architecture website thumbnail',
        height: 484,
        width: 860,
      },
      {
        src: '/static/images/ctarch-mobile-thumb.webp',
        alt: 'City Tech Architecture mobile thumbnail',
        height: 484,
        width: 224,
      },
    ],
    description: [
      'The public website for the Department of Architecture at New York City College of Technology (CUNY): news, events, electives, and student work.',
      'Built with Next.js and Sanity so faculty can publish updates without touching code, with responsive layouts and optimized imagery from the CMS.',
    ],
    tags: ['react', 'next.js', 'sanity.io'],
    links: [{ linkText: 'ctarch.online', url: 'https://www.ctarch.online/' }],
  },
  {
    title: 'Projectr',
    video: null,
    images: [
      {
        src: '/static/images/projectr-desktop.webp',
        alt: 'Projectr website thumbnail',
        height: 484,
        width: 860,
      },
      {
        src: '/static/images/projectr-mobile-thumb.webp',
        alt: 'Projectr mobile thumbnail',
        height: 484,
        width: 224,
      },
    ],
    description: [
      'Projectr is a social platform for film fans to surface demand—through votes and reserved seats—so independent and local theaters can align programming with what audiences actually want.',
      'It ships as a Next.js web app and React Native clients from a single monorepo, reusing Tamagui-based components across platforms. Supplementary pipelines use AI to transcribe film podcasts and extract film titles and structured, episode-level film intelligence at scale.',
    ],
    tags: ['react', 'next.js', 'react native', 'tamagui', 'monorepo', 'ai'],
    links: [{ linkText: 'projectr.nyc', url: 'https://projectr.nyc/' }],
  },
  {
    title: 'Queen Ballers',
    video: null,
    images: [
      { src: '/static/images/queen-ballers.webp', alt: 'Queen ballers website thumbnail', height: 242, width: 446 },
      { src: '/static/images/qb-mobile-thumb.webp', alt: 'Queen ballers mobile thumbnail', height: 242, width: 122 },
    ],
    description: [
      "Queen Ballers provides in depth women's basketball coverage, player highlights, & drills for athletes.",
      'This site is a headless wordpress project built on the latest version of Next.js. I maintain this site regularly as a way to stay on top of the most recent features in Next.js including the app router, and partial pre-rendering.',
    ],
    tags: ['react', 'next.js', 'mongodb', 'headless wordpress', 'cheerio'],
    links: [{ linkText: 'queen-ballers.vercel.app', url: 'https://queen-ballers.vercel.app/' }],
  },
  {
    title: 'Greywing',
    video: { kind: 'mp4', src: '/static/images/grey-wing-ipad-demo.mp4' },
    images: [
      { src: '/static/images/grey-wing-marketing.webp', alt: 'Greywing website thumbnail', height: 242, width: 446 },
    ],
    description: [
      'I worked with Greywing to build out the initial version of their cargo ship fleet management platform, and their marketing website.',
    ],
    tags: ['react', 'next.js', 'leaflet', 'mapbox studio', 'google maps api'],
    links: [{ linkText: 'grey-wing.com', url: 'https://greywing-marketing-caqps9urj-dbudi.vercel.app/' }],
  },
  {
    title: 'Vodium',
    video: { kind: 'mp4', src: '/static/images/vodium-demo.mp4', hasAudio: true },
    images: [
      { src: '/static/images/vodium-website.webp', alt: 'Vodium website thumbnail', height: 242, width: 446 },
      { src: '/static/images/vodium.webp', alt: 'Vodium thumbnail', height: 242, width: 446 },
    ],
    description: [
      'An Electron app for macOS and Windows. Vodium is a simple teleprompter that makes it easier to deliver speeches over online video conferences.',
      'I built this turnkey SaaS business for a client, which includes a marketing website and payment implementation via Stripe.',
    ],
    tags: ['electron', 'react', 'mongodb', 'wordpress', 'stripe api'],
    links: [{ linkText: 'vodium.us', url: 'https://vodium.us/' }],
  },
  {
    title: 'Mealdig',
    video: null,
    images: [
      { src: '/static/images/mealdig.webp', alt: 'Mealdig thumbnail', height: 242, width: 446 },
      { src: '/static/images/order-4-thumb.webp', alt: 'Mealdig older thumbnail', height: 242, width: 446 },
      { src: '/static/images/qsr-thumb.webp', alt: 'API data model thumbnail', height: 242, width: 446 },
    ],
    description: [
      'A search engine optimized site with dynamically generated pages, based on user-generated content. Mealdig lets users share their favorite custom orders at quick service restaurants like Chipotle and &pizza.',
    ],
    tags: ['react', 'next.js', 'typescript', 'graphql', 'node', 'express', 'mongoose'],
    links: [
      { linkText: 'mealdig.com', url: 'https://mealdig.com/' },
      { linkText: 'open repo', url: 'https://github.com/dbudimir/mealdig' },
    ],
  },
  {
    title: 'EVERFI Training Survey',
    video: null,
    images: [
      { src: '/static/images/everfi-survey-thumb.webp', alt: 'Everfi survey thumbnail', height: 242, width: 446 },
      {
        src: '/static/images/everfi-survey-mobile-thumb.webp',
        alt: 'Everfi survey mobile thumb',
        height: 242,
        width: 122,
      },
    ],
    description: [
      'A custom Javascript survey designed to engage leads.',
      'This survey integrates directly with a Google sheet so that the marketing team could quickly access the results.',
    ],
    tags: ['javascript', 'html', 'css', 'google sheets api'],
    links: [{ linkText: 'view survey', url: 'https://everfi.com/surveys/workplace-training-evaluation/' }],
  },
  {
    title: 'NBA Starting Five',
    video: null,
    images: [
      { src: '/static/images/starting-five-thumb.webp', alt: 'Nba starting 5 thumbnail', height: 242, width: 446 },
      { src: '/static/images/starting-five-mobile.webp', alt: 'Nba starting 5 mobile', height: 242, width: 122 },
    ],
    description: [
      'Users can create and share a list of their top NBA players for any custom sub-category they choose. For example, top 5 best dunkers, European players, best all time Lakers, etc.',
      'This app uses a public database to capture player stats and calls the Bing API to grab player photos.',
    ],
    tags: ['react', 'node', 'express', 'bing api'],
    links: [{ linkText: 'open repo', url: 'https://github.com/dbudimir/nba-starting-five' }],
  },
  {
    title: 'Simon',
    video: null,
    images: [
      { src: '/static/images/simon-thumb.webp', alt: 'Simon thumbnail', height: 242, width: 446 },
      { src: '/static/images/simon-mobile-thumb.webp', alt: 'Simon mobile thumbnail', height: 242, width: 122 },
    ],
    description: [
      'My first Javascript project. Simon is memory game where the player is given a click pattern that they have to replicate.',
      'After they successfully reproduce the pattern, the game will add one more item to the sequence and the user will need to replicate the pattern again from the start.',
    ],
    tags: ['javascript', 'html', 'css'],
    links: [
      { linkText: 'play simon', url: '/static/simon/index.html' },
      { linkText: 'open repo', url: 'https://github.com/dbudimir/simon' },
    ],
  },
];

export default projects;
