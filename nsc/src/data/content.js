import { T1 } from './m1.js';
import { T2 } from './m2.js';
import { T3 } from './m3.js';
import { T4 } from './m4.js';
import { T5 } from './m5.js';
import { TAPX } from './apx.js';

const MODS = {
  m1: 'Module I · Security concepts and number theory',
  m2: 'Module II · Symmetric ciphers',
  m3: 'Module III · Public key cryptography',
  m4: 'Module IV · Message authentication and hash functions',
  m5: 'Module V · Authentication applications',
  cmp: 'Revision · Comparisons',
  apx: 'Revision · Appendix',
};
const T = [...T1, ...T2, ...T3, ...T4.filter((t) => t.mod === 'm4'), ...T5, ...T4.filter((t) => t.mod === 'cmp'), ...TAPX];
export { MODS, T };
