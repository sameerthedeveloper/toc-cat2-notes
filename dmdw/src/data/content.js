import { T1 } from './m1.js';
import { T2 } from './m2.js';
import { T5 } from './m5.js';
import { T3 } from './m3.js';
import { T4 } from './m4.js';
import { MORE } from './more.js';

const MODS = {
  m1: 'Module I · Introduction and data warehousing',
  m2: 'Module II · Association rule mining',
  m3: 'Module III · Classification and prediction',
  m4: 'Module IV · Cluster analysis',
  m5: 'Module V · Multidimensional and complex data mining',
  cmp: 'Revision · Comparisons',
};
const BASE = [...T1, ...T2, ...T3, ...T4.filter((t) => t.mod !== 'cmp'), ...T5, ...T4.filter((t) => t.mod === 'cmp')];
const T = BASE.map((t) => (MORE[t.id] ? { ...t, body: t.body + MORE[t.id] } : t));
export { MODS, T };
