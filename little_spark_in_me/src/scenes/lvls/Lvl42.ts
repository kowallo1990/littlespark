import { LvlConfig } from '../../objects/LvlConfig';

// The kid is just above the start, but the way there leads around
export const lvl42: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 100, y: 340 },
    platforms: [
        { type: 'ground_short', x: 160, y: 300, repeat: 3, stepX: 320 },
        { type: 'ground_short', x: 1500, y: 170 },
    ],
    spikes: [
        { x: 800, y: 50 },
        { x: 640, y: 340 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 1000,
            y: 100,
            speed: 200,
            boundaries: { left: 350, right: 1250, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1000,
            y: 360,
            speed: 200,
            boundaries: { left: 300, right: 1200, y: 360 },
        },
    ],
};
