import { LvlConfig } from '../../objects/LvlConfig';

// Low corridor, there is no room to jump. Enemies fall through the ceiling
export const lvl33: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_short', x: 460, y: 130, repeat: 3, stepX: 320 },
    ],
    spikes: [
        { x: 350, y: 170, repeat: 12, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 560,
            startY: 60,
            endY: 300,
            speed: 160,
            delay: 0.8,
        },
        {
            type: 'enemy_ground_vertical',
            x: 940,
            startY: 60,
            endY: 300,
            speed: 200,
            delay: 0.4,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1320,
            startY: 60,
            endY: 300,
            speed: 240,
            delay: 0.8,
        },
    ],
};
