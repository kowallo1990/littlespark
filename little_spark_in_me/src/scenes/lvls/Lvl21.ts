import { LvlConfig } from '../../objects/LvlConfig';

// Only the ground, the player and the kid
export const lvl21: LvlConfig = {
    platforms: [
        { type: 'ground_short', x: 450, y: 120 },
        { type: 'ground_short', x: 650, y: 220 },
        { type: 'ground_short', x: 850, y: 320 },
        { type: 'ground_high_gravity', x: 950, y: 110,  },
    ],
    spikes: [
        { x: 850, y: 150 },
        { x: 950, y: 150 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 700,
            y: 100,
            boundaries: { left: 600, right: 800, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1200,
            y: 100,
            boundaries: { left: 1100, right: 1900, y: 50 },
        },
    ],
};
