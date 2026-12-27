import { LvlConfig } from '../../objects/LvlConfig';

export const lvl18: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obstacle_high', x: 400, y: 105, repeat: 1, stepX: 1000 },
        { type: 'obstacle_high', x: 900, y: 220,  },
    ],
     enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 700,
            startY: 60,
            endY: 300,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1100,
            startY: 60,
            endY: 300,
            speed: 280,
        },
    ],
};
