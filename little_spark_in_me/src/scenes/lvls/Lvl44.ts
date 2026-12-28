import { LvlConfig } from '../../objects/LvlConfig';

// Small islands over the spikes with an enemy in every gap
export const lvl44: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obsticle', x: 360, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 660, y: 220, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 960, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1260, y: 220, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1560, y: 140, repeat: 1, stepX: 50 },
    ],
    spikes: [
        { x: 300, y: 50, repeat: 13, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 535,
            startY: 120,
            endY: 420,
            speed: 180,
        },
        {
            type: 'enemy_ground_vertical',
            x: 835,
            startY: 120,
            endY: 420,
            speed: 220,
            delay: 0.3,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1135,
            startY: 120,
            endY: 420,
            speed: 260,
            delay: 0.6,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1435,
            startY: 120,
            endY: 420,
            speed: 300,
            delay: 0.9,
        },
    ],
};
