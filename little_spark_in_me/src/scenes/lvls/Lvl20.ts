import { LvlConfig } from '../../objects/LvlConfig';

export const lvl20: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obstacle_high', x: 900, y: 80,  },
        { type: 'ground_high_gravity', x: 1150, y: 110,  },
    ],
    spikes: [
        { x: 1100, y: 150 },
        { x: 1200, y: 150 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 1400,
            startY: 60,
            endY: 150,
            speed: 120,
        },
    ]
};
