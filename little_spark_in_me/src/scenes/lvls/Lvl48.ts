import { LvlConfig } from '../../objects/LvlConfig';

// Stairs, a wall, a heavy trap right behind it and a guard next to the kid
export const lvl48: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_short', x: 360, y: 130 },
        { type: 'ground_short', x: 600, y: 250 },
        { type: 'obstacle_high', x: 900, y: 110, repeat: 1, stepY: 200 },
        { type: 'ground_high_gravity', x: 1270, y: 110 },
    ],
    spikes: [
        { x: 500, y: 50, repeat: 3, stepX: 100 },
        { x: 1170, y: 150, repeat: 2, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 680,
            y: 310,
            scale: 0.7,
            speed: 100,
            boundaries: { left: 570, right: 760, y: 310 },
        },
        {
            type: 'enemy_ground_vertical',
            x: 1010,
            startY: 60,
            endY: 400,
            speed: 200,
        },
        {
            type: 'enemy_flying',
            x: 1590,
            y: 190,
            axisX: 240,
            axisY: 240,
            lapTime: 2600,
        },
    ],
};
