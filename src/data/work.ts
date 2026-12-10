export interface WorkItem {
  title: string;
  kicker: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const work: WorkItem[] = [
  {
    title: 'Theater',
    kicker: 'Multimedia collaboration platform',
    summary:
      'A collaboration platform for enterprise, smart cities and governance, running on large interactive touch surfaces. I led R&D and core development.',
    highlights: [
      'Custom Chromium-based browser with a DirectX 11 GPU path: up to 15 web pages at 4K and 60 fps inside the 3D scene',
      'C# and C++ plugins and Windows services that connect Unity to native OS features and databases',
      'Architecture designed to handle very demanding graphics workloads',
      'HLSL shaders for the annotation tools: markers on PDFs and the whiteboard',
      'Redis and OnlyOffice services running in Docker containers'
    ],
    stack: ['Unity', 'C#', 'C++', 'Chromium', 'WebRTC', 'DirectX11', 'Docker', 'HLSL'],
  },
  {
    title: 'Trion',
    kicker: 'Industry 4.0 · Real-time localisation',
    summary:
      'Real-time 3D visualisation for indoor and outdoor localisation. Live position data from RTLS and Ultra-Wide Band sensors is shown as explorable 3D scenes in the browser.',
    highlights: [
      'Live 3D scenes driven by streaming RTLS / UWB position data',
      'React and Three.js front end rendering ~50k pallets and up to 10 live UWB tags at 60 fps',
      'Led a three-person React and TypeScript team from architecture to production',
      'C# backend-for-frontend with APIs, SQL databases and a Razor UI; the whole stack containerised with Docker'
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'RTLS', 'UWB', 'C#', 'SQL', 'Docker'],
  },
];

export const skills = [
  {
    group: 'Languages & frameworks',
    items: ['C#', '.NET', 'C/C++', 'TypeScript', 'React', 'Three.js', 'Unity', 'Docker', 'SQL', 'HLSL', 'DirectX 11', 'WebRTC', 'Python', 'Java'],
  },
  {
    group: 'Core competencies',
    items: [
      'Software architecture',
      'Graphics programming',
      '3D mathematics',
      'Design patterns',
      'Algorithms',
      'Technical leadership',
    ],
  },
  {
    group: 'Spoken languages',
    items: ['Italian', 'English (C1)'],
  },
];

export const experience = [
  {
    period: '2016 — 2026',
    title: 'Team Lead (2020–2026) · Software Developer (2016–2020)',
    org: 'CT Innovation S.r.l.',
    place: 'Verona, Italy',
    text: 'Led a three-person React and TypeScript team on Trion and R&D on Theater, plus custom rendering pipelines and native integrations.',
  },
  {
    period: '2016 — Present',
    title: 'Game Developer',
    org: 'Game jams',
    place: 'Online & worldwide',
    text: 'Gameplay programming, VR interactions on Oculus, and VFX in game jam teams, including entries across Global Game Jam, Nordic Game Jam and online jams.',
  },
  {
    period: 'In progress',
    title: 'B.S. Computer Science & Engineering',
    org: 'Università degli Studi di Verona',
    place: 'Part-time'
  },
  {
    period: '2014',
    title: 'Programming Challenges: 1st place',
    org: 'Open M.S. course, Prof. Romeo Rizzi · taken before my degree',
    place: 'Verona, Italy',
    text: 'Wrote a C++ AI for a variant of Triple Triad (Final Fantasy VIII) that ranked first in head-to-head matches against other students’ algorithms. Full marks.',
  },
];
