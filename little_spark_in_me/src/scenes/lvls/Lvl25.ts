import { LvlConfig } from '../../objects/LvlConfig';

export const lvl25: LvlConfig = {
    platforms: [
        { type: 'obstacle_high', x: 960, y: 110, repeat: 1, stepY: 200 },
        { type: 'ground_short', x: 380, y: 120, repeat: 2, stepX: 200, stepY: 100 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 1400,
            y: 250,
            axisX: 700,
            axisY: 280,
            lapTime: 4500,
        },
    ],
};
