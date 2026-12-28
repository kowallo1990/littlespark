import { LvlConfig } from '../../objects/LvlConfig';

// Spikes on the heavy platforms, the only way is under them
export const lvl29: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_high_gravity', x: 600, y: 110 },
        { type: 'ground_high_gravity', x: 1250, y: 110 },
    ],
    spikes: [
        { x: 550, y: 150, repeat: 1, stepX: 100 },
        { x: 1200, y: 150, repeat: 1, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 920,
            startY: 60,
            endY: 280,
            speed: 160,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1080,
            startY: 60,
            endY: 280,
            speed: 160,
            delay: 0.5,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1560,
            startY: 60,
            endY: 280,
            speed: 220,
            delay: 0.9,
        },
    ],
};
