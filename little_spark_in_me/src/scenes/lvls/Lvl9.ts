import { LvlConfig } from '../../objects/LvlConfig';

export const lvl9: LvlConfig = {
    kid: { x: 600, y: 860 },
    platforms: [
        { type: 'ground_short', x: 450, y: 120 },
        { type: 'ground_short', x: 650, y: 220 },
        { type: 'ground_short', x: 850, y: 320 },
        { type: 'ground_short', x: 1250, y: 420 },
        { type: 'ground_short', x: 1000, y: 530 },
        { type: 'ground_short', x: 850, y: 600 },
        { type: 'ground_short', x: 600, y: 700 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 850,
            y: 650,
            scale: 0.7,
            boundaries: { left: 700, right: 1000, y: 650 },
        },
    ],
};
