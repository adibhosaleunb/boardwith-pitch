import { slides } from '../data/startupData.js';
import Cover from './Cover.jsx';
import Problem from './Problem.jsx';
import Research from './Research.jsx';
import Solution from './Solution.jsx';
import Prototype from './Prototype.jsx';
import MarketSize from './MarketSize.jsx';
import Competition from './Competition.jsx';
import TeamValues from './TeamValues.jsx';
import Founder from './Founder.jsx';
import BusinessModel from './BusinessModel.jsx';
import Roadmap from './Roadmap.jsx';
import Closing from './Closing.jsx';

// cs6971-final-pitch: eleven core slides in the course's "How to pitch"
// order, the last one the close (logo, taglines, contact). No backups:
// answers for Q&A live in each slide's notes. Cover, problem, solution and
// the financial model reuse the final-pitch layouts; the rest are new. The
// other Gate 1 and 3-minute components stay in the repo, unused here.
const COMPONENTS = {
  cover: Cover,
  problem: Problem,
  research: Research,
  solution: Solution,
  prototype: Prototype,
  market: MarketSize,
  competition: Competition,
  team: Founder, // cs6971-final-pitch-solo: the founder alone (TeamValues on cs6971-final-pitch)
  'trip-money': BusinessModel,
  ask: Roadmap,
  close: Closing,
};

export const deck = slides.map((slide) => ({ slide, Component: COMPONENTS[slide.id] }));

export const CORE_COUNT = slides.filter((s) => typeof s.number === 'number').length;

// '#/1' … '#/11'
export const hashFor = (index) => `#/${String(slides[index].number).toLowerCase()}`;

export function indexFromHash(hash) {
  const key = hash.replace(/^#\/?/, '').toLowerCase();
  const i = slides.findIndex((s) => String(s.number).toLowerCase() === key);
  return i === -1 ? 0 : i;
}

export const counterFor = (index) => {
  const n = slides[index].number;
  return typeof n === 'number' ? `${n} / ${CORE_COUNT}` : n;
};
