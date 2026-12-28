import { LvlConfig } from '../../objects/LvlConfig';

// Two walls, the way over each of them is guarded
export const lvl27: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obsticle', x: 520, y: 60 },
        { type: 'obstacle_high', x: 600, y: 110 },
        { type: 'obsticle', x: 1220, y: 60 },
        { type: 'obstacle_high', x: 1300, y: 110 },
    ],
    spikes: [
        { x: 960, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 600,
            startY: 290,
            endY: 600,
            speed: 200,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1300,
            startY: 290,
            endY: 600,
            speed: 200,
            delay: 0.8,
        },
    ],
};
