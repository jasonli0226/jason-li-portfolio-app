import { awards, publications } from '../data/awards'
import { projects } from '../data/projects'
import { skillCategories } from '../data/skills'

export type StationId =
  | 'projects'
  | 'skills'
  | 'experience'
  | 'research'
  | 'about'
  | 'contact'

export type Vec3 = [number, number, number]

export type StationConfig = {
  id: StationId
  shortcut: string
  label: string
  shortLabel: string
  stat: string
  tagline: string
  accent: string
  cameraPosition: Vec3
  cameraTarget: Vec3
  labelAnchor: Vec3
}

const TOTAL_UNIQUE_SKILLS = new Set(skillCategories.flatMap((c) => c.items))
  .size
const TOTAL_AWARDS_AND_PAPERS = awards.length + publications.length

export const OVERVIEW_CAMERA = {
  position: [10.4, 8.2, 10.4] as Vec3,
  target: [-0.15, 1.35, 0.15] as Vec3,
}

export const STATIONS: readonly StationConfig[] = [
  {
    id: 'projects',
    shortcut: '1',
    label: 'Projects & Workstation',
    shortLabel: 'Projects',
    stat: `${projects.length} builds`,
    tagline: 'jas-agent, Clawix, harness-forge & mocksmith',
    accent: '#22d3ee',
    cameraPosition: [2.4, 3.1, 3.2],
    cameraTarget: [-1.15, 1.45, -1.65],
    labelAnchor: [-1.2, 2.75, -1.75],
  },
  {
    id: 'skills',
    shortcut: '2',
    label: 'Skills & MLOps Rack',
    shortLabel: 'Skills',
    stat: `${TOTAL_UNIQUE_SKILLS} skills`,
    tagline: 'Docker swarms, AWS MLOps & Deep Learning stack',
    accent: '#a855f7',
    cameraPosition: [1.4, 3.3, 4.0],
    cameraTarget: [2.25, 1.65, -2.05],
    labelAnchor: [2.25, 3.35, -2.05],
  },
  {
    id: 'experience',
    shortcut: '3',
    label: 'Experience & HK Skyline',
    shortLabel: 'Experience',
    stat: '10+ yrs',
    tagline: 'AAHK → XTRA Sensing → Tecky → Myndar',
    accent: '#38bdf8',
    cameraPosition: [2.8, 3.3, 2.5],
    cameraTarget: [0.05, 2.3, -3.15],
    labelAnchor: [0.05, 3.78, -3.1],
  },
  {
    id: 'research',
    shortcut: '4',
    label: 'Research & Awards',
    shortLabel: 'Research',
    stat: `${publications.length} papers · ${TOTAL_AWARDS_AND_PAPERS} honors`,
    tagline: 'Geneva Gold, NVIDIA DLI, META & LUCID papers',
    accent: '#f59e0b',
    cameraPosition: [2.9, 3.2, 2.2],
    cameraTarget: [-3.05, 2.35, 0.55],
    labelAnchor: [-3.0, 3.5, 0.55],
  },
  {
    id: 'about',
    shortcut: '5',
    label: 'About & CUHK Corner',
    shortLabel: 'About',
    stat: 'CUHK BSc & MSc',
    tagline: 'Background, CUHK Information Engineering & lab',
    accent: '#34d399',
    cameraPosition: [3.6, 3.0, 4.9],
    cameraTarget: [-2.15, 1.35, 2.15],
    labelAnchor: [-2.2, 2.85, 2.1],
  },
  {
    id: 'contact',
    shortcut: '6',
    label: 'Contact Intercom',
    shortLabel: 'Contact',
    stat: 'Hong Kong',
    tagline: 'Email, LinkedIn & GitHub',
    accent: '#f472b6',
    cameraPosition: [4.8, 2.7, 3.9],
    cameraTarget: [2.55, 1.35, 1.55],
    labelAnchor: [2.55, 2.18, 1.55],
  },
] as const

export const STATION_BY_ID: Record<StationId, StationConfig> =
  Object.fromEntries(STATIONS.map((s) => [s.id, s])) as Record<
    StationId,
    StationConfig
  >
