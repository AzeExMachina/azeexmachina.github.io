import type { ImageMetadata } from 'astro';
import retrobardShot from '../assets/projects/retrobard.png';
import whyWontItStartShot from '../assets/projects/why-wont-it-start.png';

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface Project {
  title: string;
  kicker: string;
  /** Small pill next to the kicker, e.g. "Beta". */
  status?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  image?: { src: ImageMetadata; alt: string };
}

export const projects: Project[] = [
  {
    title: 'Why Won’t It Start?',
    kicker: 'Personal project · Docker Desktop extension',
    summary:
      'Ever had those \"why isn\'t it starting?!\" moments with a docker compose stack? Well, I did! Enters this extension: pick a project and it shows how each service started over time and, in plain words, why the ones that didn’t are stuck, starting from the root cause.',
    highlights: [
      'A live startup timeline for each service, rebuilt from docker inspect when Docker has already thrown the older events away',
      'Findings in plain language, root cause first: crash loops, failing healthchecks, port conflicts, out-of-memory kills and services blocked by a dependency, each with its evidence and a next step',
      'A service map in 2D or in 3D with Three.js, where each network is a floor, so a dependency between two services that share no network shows up as a red arrow',
      'Read-only on purpose: it can run only ps, inspect, events, stats and logs, and the code refuses any other Docker command'
    ],
    stack: ['TypeScript', 'React', 'MUI', 'Three.js', 'Docker Extensions SDK', 'Vitest', 'Playwright'],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/AzeExMachina/why-wont-it-start', primary: true },
      { label: 'Image on Docker Hub', href: 'https://hub.docker.com/r/davidealdegheri/why-wont-it-start' },
    ],
    image: {
      src: whyWontItStartShot,
      alt: 'The 3D service map of a broken demo stack: running services stand as blocks, green when healthy and red for db, which is unhealthy. Services that stopped or never started, such as hog (out of memory), worker (exited) and api (still waiting), lie flat.',
    },
  },
  {
    title: 'RetroBard',
    kicker: 'Personal project · Windows desktop app',
    status: 'Beta',
    summary:
      'Gives retro RPGs a voice. RetroBard reads the dialogue box of the emulator window as you play and speaks each line in a voice chosen for that character, using ElevenLabs or a voice server of your choice.',
    highlights: [
      'Captures only the linked game window with Windows Graphics Capture, never the rest of the screen',
      'Reads the game’s own pixel font by matching letter shapes taught once: exact text in milliseconds, no OCR model',
      'Speaks through ElevenLabs or any OpenAI-compatible voice server, including free ones running on your own PC',
      'Streams speech as raw PCM, so each line starts playing while it is still arriving',
      'Private by design: no accounts, no telemetry and no global keyboard hook',
    ],
    stack: ['Python', 'PySide6', 'OpenCV', 'Win32', 'ElevenLabs', 'OpenAI speech API'],
    links: [
      { label: 'Get it on itch.io', href: 'https://aze-ex-machina.itch.io/retrobard', primary: true },
      { label: 'Source on GitHub', href: 'https://github.com/AzeExMachina/RetroBard' },
    ],
    image: {
      src: retrobardShot,
      alt: 'RetroBard’s pixel-art logo above a retro dialogue box that reads “BARD: Every line of dialogue, read aloud in AI voices.”',
    },
  },
];
