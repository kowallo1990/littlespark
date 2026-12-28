import { LvlConfig } from '../../objects/LvlConfig';

// Zigzag to the top, two platforms are patrolled
export const lvl28: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 500, y: 700 },
    platforms: [
        { type: 'ground_short', x: 500, y: 150 },
        { type: 'ground_short', x: 900, y: 270 },
        { type: 'ground_short', x: 1300, y: 390 },
        { type: 'ground_short', x: 900, y: 520 },
        { type: 'ground_short', x: 500, y: 650 },
    ],
    spikes: [
        { x: 800, y: 50, repeat: 8, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 330,
            scale: 0.7,
            speed: 100,
            boundaries: { left: 750, right: 1050, y: 330 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 580,
            scale: 0.7,
            speed: 140,
            boundaries: { left: 750, right: 1050, y: 580 },
        },
    ],
};
