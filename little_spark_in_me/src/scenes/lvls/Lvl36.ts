import { LvlConfig } from '../../objects/LvlConfig';

// The kid in a pit, the only safe place to land is in the middle
export const lvl36: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 960, y: 60 },
    platforms: [
        { type: 'ground_short', x: 300, y: 140 },
        { type: 'ground_short', x: 580, y: 260 },
        { type: 'obstacle_high', x: 760, y: 110, repeat: 1, stepY: 200 },
        { type: 'obstacle_high', x: 1160, y: 110, repeat: 1, stepY: 200 },
    ],
    spikes: [
        { x: 829, y: 50 },
        { x: 1091, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 960,
            y: 320,
            axisX: 260,
            axisY: 240,
            lapTime: 3000,
        },
    ],
};
