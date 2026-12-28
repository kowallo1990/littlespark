import { LvlConfig } from '../../objects/LvlConfig';

// Once under, once over: a jump too far ends on the spikes
export const lvl43: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_high_gravity', x: 480, y: 110 },
        { type: 'obsticle', x: 840, y: 60 },
        { type: 'obstacle_high', x: 900, y: 105 },
        { type: 'ground_high_gravity', x: 1250, y: 110 },
        { type: 'obsticle', x: 1540, y: 60 },
        { type: 'obstacle_high', x: 1600, y: 105 },
    ],
    spikes: [
        { x: 430, y: 150, repeat: 1, stepX: 100 },
        { x: 1200, y: 150, repeat: 1, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 720,
            startY: 60,
            endY: 280,
            speed: 170,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1010,
            startY: 60,
            endY: 330,
            speed: 210,
            delay: 0.4,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1600,
            startY: 280,
            endY: 560,
            speed: 200,
        },
    ],
};
