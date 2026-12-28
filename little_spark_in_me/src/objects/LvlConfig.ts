import { EnemyConfig } from './Enemy';

// Description of a level, LvlPrototype builds the scene from it.
// Positions are the centres of objects in the 1920x1080 space: x is counted from the left edge
// and y is the height ABOVE THE BOTTOM of the screen (the top of the ground is at y = 40).
// Everything is optional, {} is a level with only the ground, the player and the kid.
export type LvlConfig = {
    player?: Position;
    // texture: 'player' is used for the wife
    kid?: Partial<Position> & { texture?: 'kid' | 'player' };
    platforms?: PlatformConfig[];
    spikes?: (Position & Row)[];
    enemies?: LvlEnemyConfig[];
    // How long the spark lights up the level (and stops the player), in ms
    sparkTime?: number | ((state: LvlState) => number);
    canUseSpark?: boolean;
    // Key of the scene after the kid is found, by default the next level in the LVLS list
    next?: string | ((state: LvlState) => string);
};

export type Position = { x: number, y: number };

// Repeats an object every stepX / stepY px. repeat is the number of ADDITIONAL copies, repeat: 4 gives 5 objects
export type Row = { repeat?: number, stepX?: number, stepY?: number };

export type PlatformConfig = Position & Row & {
    // ground_short: 320x40, obsticle: 50x40, obstacle_high: 38x220
    // ground_high_gravity: much stronger gravity for the player anywhere above it
    type: 'ground_short' | 'ground_high_gravity' | 'obsticle' | 'obstacle_high';
};

export type LvlEnemyConfig = EnemyConfig & {
    // Only for enemy_ground_horizontal: x of the invisible blocks that turn it back, y is their height
    boundaries?: { left: number, right: number, y: number };
};

// What the player did so far, passed between scenes
// sparkCount: uses of the spark in the whole game, also in failed attempts
export type LvlState = { usedSpark: boolean, sparkCount: number, rest: boolean, wasOnWeak: boolean };
