import { LvlConfig } from '../../objects/LvlConfig';

// Down through three floors, the kid waits at the bottom
export const lvl45: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    player: { x: 100, y: 700 },
    kid: { x: 100, y: 60 },
    platforms: [
        { type: 'ground_short', x: 160, y: 640, repeat: 4, stepX: 320 },
        { type: 'ground_short', x: 480, y: 420, repeat: 4, stepX: 320 },
        { type: 'ground_short', x: 160, y: 200, repeat: 4, stepX: 320 },
    ],
    spikes: [
        { x: 700, y: 680 },
        { x: 1200, y: 680 },
        { x: 1000, y: 460 },
        { x: 900, y: 240 },
        { x: 700, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 1100,
            y: 500,
            speed: 180,
            boundaries: { left: 400, right: 1500, y: 480 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 280,
            speed: 240,
            boundaries: { left: 400, right: 1500, y: 260 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 100,
            speed: 200,
            boundaries: { left: 300, right: 1500, y: 50 },
        },
    ],
};
