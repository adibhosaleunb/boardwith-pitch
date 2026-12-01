import { slides } from '../data/startupData.js';
import Cover from './Cover.jsx';
import Problem from './Problem.jsx';
import Hook from './Hook.jsx';
import Research from './Research.jsx';
import Solution from './Solution.jsx';
import Prototype from './Prototype.jsx';
import MarketSize from './MarketSize.jsx';
import Compare from './Compare.jsx';
import TeamValues from './TeamValues.jsx';
import FinanceTraction from './FinanceTraction.jsx';
import AskWrap from './AskWrap.jsx';

// cs6971-final-pitch: eleven core slides in the order of the last slide of
// the course's "How to pitch" deck, no backups (answers for Q&A live in each
// slide's notes). Cover, problem and solution reuse the final-pitch layouts;
// the rest are new. The road map reuses the prototype layout. The other
// Gate 1 and 3-minute components stay in the repo, unused here.
const COMPONENTS = {
  cover: Cover,
  hook: Hook,
  problem: Problem,
  research: Research,
  solution: Solution,
  market: MarketSize,
  competition: Compare,
  team: TeamValues,
  roadmap: Prototype,
  finance: FinanceTraction,
  close: AskWrap,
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
