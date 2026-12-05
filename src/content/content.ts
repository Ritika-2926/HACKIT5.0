/**
 * HACKIT 5.0 — Verified Content & Kollywood Creative Script
 *
 * Sourced exclusively from:
 * 1. HACKIT 5.0 – Official Teaser.html
 * 2. hackit venue sponsor proposal.pdf
 * 3. SVCE_Club_Logos_Reference.pdf
 */


export interface KeyObjective {
  number: string;
  reelCode: string;
  title: string;
  description: string;
}

export interface StandoutPillar {
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface StoryboardAct {
  actNumber: string;
  actTitle: string;
  stageSubtitle: string;
  reelLabel: string;
  scriptNotes: string;
  cinematicCue: string;
  deliverableFocus: string;
}
export const teaserTaglines = {
  englishOpening: 'THIS IS NOT AN ORDINARY DAY.',
  productionBanner: 'DEPARTMENT OF INFORMATION TECHNOLOGY, SVCE PRESENTS',
  clubsLine: 'AIT  ·  CSI SVCE  ·  CYBER NOVA',
};


export const cbccCertificateData = {
  formNumber: 'FORM HACK-A',
  ruleNumber: 'Rule 24 (hrs)',
  emblemSymbol: '⚡',
  emblemLabel: 'CODE · FIRE',
  boardName: 'CENTRAL BOARD OF CODE CERTIFICATION',
  ratingCode: 'C/A',
  ratingLabel: 'CODERS\nAPPROVED',
  filmTitle: '“HACKIT 5.0” (TAMIL / TECH)',
  lengthMeters: '86,400 SECS',
  reelsCount: '24 HRS',
  certNumber: 'No. SVCE / IT / 5.0',
  certDate: '24-HOUR MARATHON',
  applicantText: 'DEPARTMENT OF INFORMATION TECHNOLOGY, SVCE — AIT · CSI · CYBER NOVA',
  committeeHeader: 'EXAMINING COMMITTEE',
  committeeMembers: [
    '1. SMT. DEBUG DEVI',
    '2. SHRI. SYNTAX ERROR',
    '3. SMT. PULL REQUEST',
    '4. SHRI. DEADLINE KUMAR',
    '5. SHRI. COMMIT MANI, EXAMINING OFFICER',
  ],
  stampText: 'PASSED',
};

export const clapboardData = {
  production: 'HACKIT 5.0',
  roll: '05',
  scene: '01',
  take: '01',
  director: 'SVCE · DEPT. OF IT',
  camera: '24 HRS · NON-STOP',
  clubs: 'AIT · CSI · CYBER NOVA',
  dates: '24-HOUR MARATHON',
};

export const storyOverview = {
  headline: 'WHEN 24 HOURS OF ENGINEERING TURNS INTO BLOCKBUSTER CINEMA.',
  leadParagraph:
    'HACKIT 5.0 is a 24-hour National-Level Hackathon organised by the Department of Information Technology at Sri Venkateswara College of Engineering (SVCE), brought to life by the Association of Information Technologists (AIT), Computer Society of India – SVCE Branch (CSI) and Cyber Nova.',
  secondParagraph:
    'Designed as a high-energy 24-hour innovation marathon, HACKIT 5.0 brings together student developers, designers and problem-solvers from across the country to transform raw ideas into working technological prototypes under real-world constraints.',
  aitContext:
    'Through workshops, coding competitions and hands-on activities, AIT, CSI and Cyber Nova foster technical skills and innovation.',
};

export const standoutPillars: StandoutPillar[] = [
  {
    code: 'REEL 01',
    title: '24-Hour Innovation Sprint',
    subtitle: 'NON-STOP PROTOTYPE MARATHON',
    description:
      'A 24-hour sprint turning ideas into functional prototypes.',
  },
  {
    code: 'REEL 02',
    title: 'National-Level Participation',
    subtitle: 'CONVERGENCE OF STUDENT TALENT',
    description:
      'Bringing together student innovators from across the country to collaborate and compete.',
  },
  {
    code: 'REEL 03',
    title: 'Prototype-Oriented Approach',
    subtitle: 'WORKING CODE OVER SLIDE DECKS',
    description:
      'Build working prototypes that address real-world challenges.',
  },
  {
    code: 'REEL 04',
    title: 'Industry-Led Evaluation',
    subtitle: 'REAL-WORLD TECHNICAL SCRUTINY',
    description:
      'Industry professionals assess prototypes for innovation, feasibility and impact.',
  },
  {
    code: 'REEL 05',
    title: 'Collaborative Innovation',
    subtitle: 'INTERDISCIPLINARY TEAMWORK',
    description:
      'Teams combine diverse skills to develop innovative solutions.',
  },
];

export const keyObjectives: KeyObjective[] = [
  {
    number: '01',
    reelCode: 'SCENE 01 · PROBLEM-SOLVING',
    title: 'Promote Real-World Problem-Solving',
    description:
      'Encourage participants to solve real-world challenges through practical, technology-driven solutions.',
  },
  {
    number: '02',
    reelCode: 'SCENE 02 · EMERGING TECH',
    title: 'Foster Innovation and Creativity',
    description:
      'Inspire experimentation with emerging technologies and creative ideas.',
  },
  {
    number: '03',
    reelCode: 'SCENE 03 · SYNERGY',
    title: 'Encourage Interdisciplinary Collaboration',
    description:
      'Bring students from diverse backgrounds together to share knowledge and build solutions.',
  },
  {
    number: '04',
    reelCode: 'SCENE 04 · INDUSTRY BRIDGE',
    title: 'Bridge Academia and Industry',
    description:
      'Connect academic problem-solving with industry insights and expert feedback.',
  },
  {
    number: '05',
    reelCode: 'SCENE 05 · EXECUTION',
    title: 'Strengthen Technical and Professional Skills',
    description:
      'Develop coding, critical thinking, teamwork, communication and presentation skills.',
  },
  {
    number: '06',
    reelCode: 'SCENE 06 · RECOGNITION',
    title: 'Recognise Emerging Talent',
    description:
      'Identify innovative ideas and promising talent through expert evaluation.',
  },
];

export const storyboardActs: StoryboardAct[] = [
  {
    actNumber: 'ACT 01',
    actTitle: 'THE CALL',
    stageSubtitle: 'Problem Statement Release',
    reelLabel: 'OPENING REEL · CHALLENGE BRIEFING',
    scriptNotes:
      'Introduction to challenges and problem domains from industries. Teams analyze real-world constraints and select their battleground.',
    cinematicCue: 'The theatre lights dim. The problem domains hit the big screen.',
    deliverableFocus: 'Problem domain understanding & challenge selection',
  },
  {
    actNumber: 'ACT 02',
    actTitle: 'THE SETUP',
    stageSubtitle: 'Ideation & Team Strategy',
    reelLabel: 'STORYBOARDING · ARCHITECTURE',
    scriptNotes:
      'Identifying approaches and planning solutions. Teams lock in their system architecture, tech stack and execution roadmap for the 24-hour marathon.',
    cinematicCue: 'Chalkboards, wireframes and architecture diagrams take shape.',
    deliverableFocus: 'Solution blueprint & technical architecture',
  },
  {
    actNumber: 'ACT 03',
    actTitle: 'THE SPRINT',
    stageSubtitle: '24-Hour Development Sprint',
    reelLabel: 'MAIN PRODUCTION · NON-STOP CODING',
    scriptNotes:
      '24-hour designing, coding and building prototypes. Core modules, APIs, interfaces and hardware/software integrations are engineered live.',
    cinematicCue: 'Keyboards fire through the night as teams bring their ideas to life.',
    deliverableFocus: 'Core prototype engineering & feature build',
  },
  {
    actNumber: 'ACT 04',
    actTitle: 'THE CUT',
    stageSubtitle: 'Testing & Refinement',
    reelLabel: 'THE EDITING ROOM · DEBUGGING',
    scriptNotes:
      'Improving functionality and validating solutions. Edge cases are squashed, workflows are polished and end-to-end prototype stability is verified.',
    cinematicCue: 'In the editing room, every frame and function is tightened.',
    deliverableFocus: 'Debugging, validation & release candidate build',
  },
  {
    actNumber: 'ACT 05',
    actTitle: 'THE SCREENING',
    stageSubtitle: 'Final Demonstration',
    reelLabel: 'PREMIERE SHOW · LIVE DEMO',
    scriptNotes:
      'Presenting developed prototypes before the evaluation panel. Teams demonstrate live working software and defend their architectural choices.',
    cinematicCue: 'First Day First Show — the prototype runs live before the panel.',
    deliverableFocus: 'Live product demonstration & technical pitch',
  },
  {
    actNumber: 'ACT 06',
    actTitle: 'THE VERDICT',
    stageSubtitle: 'Industry Evaluation & Recognition',
    reelLabel: 'BOX OFFICE VERDICT · RECOGNITION',
    scriptNotes:
      'Assessment by industry professionals based on innovation, technical implementation, feasibility and impact, followed by recognition of emerging talent.',
    cinematicCue: 'The jury delivers the verdict. The finest builds take the spotlight.',
    deliverableFocus: 'Evaluation on innovation, implementation, feasibility & impact',
  },
];
