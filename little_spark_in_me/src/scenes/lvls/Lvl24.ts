import { LvlConfig } from '../../objects/LvlConfig';

export const lvl24: LvlConfig = {
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 480,
            y: 100,
            boundaries: { left: 200, right: 960, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1440,
            y: 100,
            boundaries: { left: 960, right: 1720, y: 50 },
        },
        {
            type: 'enemy_flying',
            x: 480,
            y: 250,
            axisX: 300,
            axisY: 200,
            delay: 0,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 250,
            axisX: 300,
            axisY: 200,
            delay: 0.1,
        },
        {
            type: 'enemy_flying',
            x: 1440,
            y: 250,
            axisX: 300,
            axisY: 200,
            delay: 0.2,
        },
    ],
};
