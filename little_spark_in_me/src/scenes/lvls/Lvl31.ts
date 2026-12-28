import { LvlConfig } from '../../objects/LvlConfig';

// The kid on the top of a tower, one enemy flies through all the stairs
export const lvl31: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 960, y: 690 },
    platforms: [
        { type: 'ground_short', x: 400, y: 160 },
        { type: 'ground_short', x: 650, y: 300 },
        { type: 'ground_short', x: 400, y: 440 },
        { type: 'ground_short', x: 650, y: 580 },
        { type: 'obstacle_high', x: 960, y: 110, repeat: 2, stepY: 200 },
        { type: 'ground_short', x: 960, y: 640 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 525,
            startY: 100,
            endY: 720,
            speed: 140,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 790,
            axisX: 500,
            axisY: 120,
            lapTime: 4000,
        },
    ],
};
