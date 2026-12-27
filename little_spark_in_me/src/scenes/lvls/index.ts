import { LvlConfig } from '../../objects/LvlConfig';
import { lvl2 } from './Lvl2';
import { lvl3 } from './Lvl3';
import { lvl4 } from './Lvl4';
import { lvl5 } from './Lvl5';
import { lvl6 } from './Lvl6';
import { lvl7 } from './Lvl7';
import { lvl8 } from './Lvl8';
import { lvl9 } from './Lvl9';
import { lvl10 } from './Lvl10';
import { lvl11 } from './Lvl11';
import { lvl12 } from './Lvl12';
import { lvl13 } from './Lvl13';
import { lvl14 } from './Lvl14';
import { lvl15 } from './Lvl15';
import { lvl16 } from './Lvl16';
import { lvl17 } from './Lvl17';
import { lvl40 } from './Lvl40';
import { lvl49 } from './Lvl49';
import { lvl50 } from './Lvl50';

// Placeholder: only the ground, the player and the kid
const empty: LvlConfig = {};

// The order in the list gives the level its number: the first one is lvl1.
// To add a level, create its file and put it here (or in place of an empty one).
export const LVLS: LvlConfig[] = [
    // 1-10
    empty, lvl2, lvl3, lvl4, lvl5, lvl6, lvl7, lvl8, lvl9, lvl10,
    // 11-20
    lvl11, lvl12, lvl13, lvl14, lvl15, lvl16, lvl17, empty, empty, empty,
    // 21-30
    empty, empty, empty, empty, empty, empty, empty, empty, empty, empty,
    // 31-40
    empty, empty, empty, empty, empty, empty, empty, empty, empty, lvl40,
    // 41-50
    empty, empty, empty, empty, empty, empty, empty, empty, lvl49, lvl50,
];
