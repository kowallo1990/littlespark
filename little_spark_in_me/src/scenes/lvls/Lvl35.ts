import { LvlConfig } from '../../objects/LvlConfig';

// Two ways: spikes and a patrol at the bottom or flying enemies at the top
export const lvl35: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obsticle', x: 260, y: 130 },
        { type: 'ground_short', x: 500, y: 260, repeat: 3, stepX: 320 },
    ],
    spikes: [
        { x: 700, y: 50 },
        { x: 1250, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 1000,
            y: 100,
            speed: 220,
            boundaries: { left: 400, right: 1600, y: 50 },
        },
        {
            type: 'enemy_flying',
            x: 750,
            y: 370,
            axisX: 360,
            axisY: 160,
            lapTime: 2600,
        },
        {
            type: 'enemy_flying',
            x: 1250,
            y: 370,
            axisX: 360,
            axisY: 160,
            lapTime: 2600,
            delay: 0.6,
        },
    ],
};
