import { LvlConfig } from '../../objects/LvlConfig';

// Heavy platforms between the spikes, jump only from the black blocks
export const lvl38: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_high_gravity', x: 800, y: 60 },
        { type: 'obsticle', x: 985, y: 60, repeat: 1, stepX: 50 },
        { type: 'ground_high_gravity', x: 1330, y: 60 },
        { type: 'obsticle', x: 1515, y: 60, repeat: 1, stepX: 50 },
    ],
    spikes: [
        { x: 390, y: 50, repeat: 2, stepX: 100 },
        { x: 1110, y: 50 },
        { x: 1640, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 800,
            startY: 112,
            endY: 330,
            speed: 150,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1330,
            startY: 112,
            endY: 330,
            speed: 190,
            delay: 0.5,
        },
    ],
};
