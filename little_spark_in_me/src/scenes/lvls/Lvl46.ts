import { LvlConfig } from '../../objects/LvlConfig';

// Heavy floor with four gates, only running helps
export const lvl46: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_high_gravity', x: 500, y: 60, repeat: 3, stepX: 320 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 560,
            startY: 112,
            endY: 330,
            speed: 150,
        },
        {
            type: 'enemy_ground_vertical',
            x: 840,
            startY: 112,
            endY: 330,
            speed: 190,
            delay: 0.3,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1120,
            startY: 112,
            endY: 330,
            speed: 230,
            delay: 0.6,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1400,
            startY: 112,
            endY: 330,
            speed: 270,
            delay: 0.9,
        },
    ],
};
