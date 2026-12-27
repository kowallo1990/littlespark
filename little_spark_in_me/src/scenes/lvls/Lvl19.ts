import { LvlConfig } from '../../objects/LvlConfig';

export const lvl19: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
     enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 400,
            startY: 60,
            endY: 300,
        },
        {
            type: 'enemy_ground_vertical',
            x: 700,
            startY: 60,
            endY: 300,
            speed: 280,
        },
        {
            type: 'enemy_ground_vertical',
            x: 900,
            startY: 60,
            endY: 300,
            speed: 280,
            delay: 0.1,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1100,
            startY: 60,
            endY: 300,
            speed: 280,
            delay: 0.2,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1200,
            startY: 60,
            endY: 300,
            speed: 420,
            delay: 0.1,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1400,
            startY: 60,
            endY: 300,
            speed: 120,
        },
    ],
};
