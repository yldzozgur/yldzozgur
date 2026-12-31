// Longer write-ups of the main projects. Facts come from the resume and the projects' own code.
export interface CaseStudy {
  slug: string;
  name: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageSize: [number, number];
  facts: [string, string][];
  flow: { name: string; detail: string; via?: string }[];
  sections: { title: string; text: string[] }[];
  link?: { label: string; href: string };
  demo?: { label: string; href: string };
  clips?: { name: string; label: string; caption: string; size?: [number, number] }[];
  shots?: { images: { src: string; alt: string; size: [number, number] }[]; caption: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'wavedrone-control',
    name: 'WaveDrone Control',
    intro: 'Watching and driving an autonomous survey boat from a laptop, a tablet or an iPhone.',
    image: '/projects/wavedrone.webp',
    imageAlt: 'The orange WaveDrone survey boat on a lake, with its operator on the shore',
    imageSize: [1087, 830],
    facts: [
      ['My role', 'Web app, iOS app and gateway'],
      ['Built with', 'React, Mapbox GL, SwiftUI, Python, FastAPI, pymavlink'],
      ['Tested with', 'ArduPilot SITL, a simulated boat'],
    ],
    flow: [
      { name: 'Web and iPhone apps', detail: 'Map, cameras, joystick, missions', via: 'WebSocket' },
      { name: 'Python gateway', detail: 'Checks the operator’s key and translates', via: 'MAVLink' },
      { name: 'Survey boat', detail: 'Runs ArduPilot' },
    ],
    demo: { label: 'Try it in your browser', href: '/demo/wavedrone/' },
    clips: [
      {
        name: 'wavedrone-web',
        label: 'Recording of the web app: taking control, arming, the boat running a survey line on the map, driving by hand and coming home',
        caption: 'The web app with the pretend boat from the demo: take control, arm, run the survey, drive by hand, come home. Sped up.',
      },
      {
        name: 'survey',
        label: 'Recording of a map on which the boat’s track fills in, line by line, across a lake',
        caption: 'A recorded survey by the boat, replayed on the map of the Moontower dashboard.',
      },
    ],
    shots: {
      images: [
        { src: '/work/wavedrone-iphone-map.webp', alt: 'WaveDrone iPhone app: map with the boat, its route and live speed and heading', size: [600, 1305] },
        { src: '/work/wavedrone-iphone-mission.webp', alt: 'WaveDrone iPhone app: mission screen with start, pause, return home and arm controls', size: [600, 1305] },
      ],
      caption: 'The iPhone app on the simulator, connected to ArduPilot’s simulated boat: the map and the mission screen.',
    },
    sections: [
      {
        title: 'The problem',
        text: [
          'A survey boat works on its own, but someone on shore still has to plan the route, see what the boat sees and take over when something looks wrong. The boat speaks MAVLink, a protocol that browsers and phones don’t understand.',
        ],
      },
      {
        title: 'What I built',
        text: [
          'A small Python gateway sits between the apps and the boat. It talks MAVLink on one side and simple WebSocket messages on the other, so both apps share one documented protocol and neither depends on how the boat is connected.',
          'On top of it I built a React web app and a native SwiftUI app. The operator gets a live map and camera feeds, draws a mission, starts, pauses or calls the boat home, drives with a joystick and edits vehicle parameters.',
        ],
      },
      {
        title: 'Keeping control safe',
        text: [
          'Sending a wrong command to a moving boat matters more than a slow page. Without an operator key the gateway only lets you watch. A phone connects over an encrypted link and sees nothing until it has logged in. Arming the boat takes a deliberate slide, and the app warns you as soon as the link is lost.',
        ],
      },
      {
        title: 'Where it stands',
        text: [
          'The full path from app to vehicle works against ArduPilot’s simulator, so new features can be tried without putting a boat in the water.',
          'The apps are not in an app store. To try the web app, open the demo: a pretend boat runs in your browser and answers the same messages as the gateway.',
        ],
      },
    ],
  },
  {
    slug: 'harmonylens',
    name: 'HarmonyLens',
    intro: 'Relationship coaching for couples: a device for the living room and an iOS app that listen and respond.',
    image: '/projects/harmonylens.webp',
    imageAlt: 'HarmonyLens home page with the iPhone app',
    imageSize: [1440, 900],
    facts: [
      ['My role', 'Device, server and iOS app'],
      ['Built with', 'React Native, Expo, Node.js, Raspberry Pi, WebSocket, RTSP'],
      ['Status', 'TestFlight beta'],
    ],
    flow: [
      { name: 'Raspberry Pi unit', detail: 'Camera, microphone and speaker', via: 'RTSP, audio' },
      { name: 'Node.js server', detail: 'Streams, speech and AI services', via: 'WebSocket' },
      { name: 'iPhone app', detail: 'Live transcript and replies' },
    ],
    clips: [
      {
        name: 'harmony',
        label: 'Recording of the HarmonyLens app during a session, with the transcript appearing as two people talk',
        caption: 'A session in the app, as shown on harmonylens.app.',
      },
    ],
    sections: [
      {
        title: 'The problem',
        text: [
          'HarmonyLens helps couples talk. For that it has to follow a real conversation in a room, know who said what, and answer while the conversation is still going on.',
        ],
      },
      {
        title: 'What I built',
        text: [
          'The hardware is a Raspberry Pi with a camera, a microphone and a speaker. A Node.js server takes its video and audio and streams them on over WebSocket.',
          'The React Native app shows the transcript as people speak. Deepgram, AssemblyAI and Whisper turn speech into text, diarization separates the speakers, Claude writes the reply and ElevenLabs gives it a voice.',
        ],
      },
      {
        title: 'Many moving parts',
        text: [
          'Every step in that chain adds delay, and any of them can drop out. Keeping the services behind one server means the app only deals with one connection, and no API keys are stored on the phone.',
        ],
      },
      {
        title: 'Where it stands',
        text: ['The app is in TestFlight beta and people can join it from the website.'],
      },
    ],
    link: { label: 'harmonylens.app', href: 'https://harmonylens.app' },
  },
  {
    slug: 'ascendant-ai',
    name: 'Ascendant AI',
    intro: 'The website of a drone engineering and manufacturing company, from first question to paid order.',
    image: '/projects/ascendant.webp',
    imageAlt: 'Ascendant AI home page',
    imageSize: [1440, 900],
    facts: [
      ['My role', 'The whole website, front to back'],
      ['Built with', 'Next.js 16, React 19, TypeScript, Tailwind CSS, Claude API, Stripe, Cal.com, Leaflet'],
      ['Tested with', 'Vitest and Playwright'],
    ],
    flow: [
      { name: 'Website', detail: 'Products, assistant, basket', via: 'HTTPS' },
      { name: 'Server routes', detail: 'Hold the keys, set the prices', via: 'APIs' },
      { name: 'Claude and Stripe', detail: 'Answers and payments' },
    ],
    sections: [
      {
        title: 'The problem',
        text: ['People who buy drones arrive with specific questions: what a product can do, what it costs and how to order it. The website has to answer them, and then take the order.'],
      },
      {
        title: 'What I built',
        text: [
          'The site shows the company’s products and engineering work. A visitor can book a call, find locations on a map and pay for an order online.',
          'An assistant answers questions from the site’s own published content. Its answer appears as it is written, so nobody looks at an empty chat box, and the API key never leaves the server.',
        ],
      },
      {
        title: 'Never trusting the browser with a price',
        text: ['The basket only sends which products and how many. The server looks up every price itself. An order is reported once the payment provider’s signature checks out and the money has been paid, so a made-up request can’t pass for a sale.'],
      },
      {
        title: 'Where it stands',
        text: ['The site is live. Automated tests check the pages, the links, the products and the order flow.'],
      },
    ],
    link: { label: 'ascndx.ai', href: 'https://ascndx.ai' },
  },
  {
    slug: 'moontower',
    name: 'Moontower',
    intro: 'A product website for fleet telemetry, and the dashboard behind it.',
    image: '/projects/moontower.webp',
    imageAlt: 'Moontower home page',
    imageSize: [1440, 900],
    facts: [
      ['My role', 'Product website, dashboard interface'],
      ['Built with', 'Next.js, TypeScript, Claude API, Stripe, Cal.com, Vercel'],
      ['Status', 'Live, with an open demo'],
    ],
    flow: [
      { name: 'Product website', detail: 'Pages, assistant, demo booking', via: 'HTTPS' },
      { name: 'Vercel functions', detail: 'Forms, checkout, answers', via: 'APIs' },
      { name: 'Claude and Stripe', detail: 'Answers and payments' },
    ],
    clips: [
      {
        name: 'dashboard',
        label: 'Recording of the Moontower dashboard: alerts, a survey track, battery and temperature charts',
        caption: 'The Moontower dashboard, open to try with sample data.',
      },
    ],
    sections: [
      {
        title: 'The problem',
        text: ['Moontower shows how machines in the field are doing. The website has to explain that to someone who has never seen it, and let them try it, book a demo or buy.'],
      },
      {
        title: 'What I built',
        text: [
          'The product site, with demo booking, checkout and contact forms that run as serverless functions. A Claude-powered assistant answers visitors from the site’s own content.',
          'I also work on the interface of the dashboard itself: alerts, live charts, and maps on which a recorded survey can be played back.',
        ],
      },
      {
        title: 'Small limits that matter',
        text: ['Each visitor can only send the assistant so many messages an hour, and the server only answers requests that come from the site. Prices are set on the server, and a test fails if they ever differ from the ones on the page.'],
      },
      {
        title: 'Where it stands',
        text: ['The website is live, and anyone can open the dashboard demo with sample data.'],
      },
    ],
    link: { label: 'Try the live demo', href: 'https://demo.moontower.live' },
  },
];
