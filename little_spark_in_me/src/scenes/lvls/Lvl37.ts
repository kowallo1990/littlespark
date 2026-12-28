import { LvlConfig } from '../../objects/LvlConfig';

// The kid in the middle of a wheel made of four enemies
export const lvl37: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 960, y: 320 },
    platforms: [
        { type: 'obsticle', x: 780, y: 150 },
        { type: 'ground_short', x: 960, y: 260 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 960,
            y: 300,
            axisX: 760,
            axisY: 460,
            lapTime: 6000,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 300,
            axisX: 760,
            axisY: 460,
            lapTime: 6000,
            delay: 1.5,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 300,
            axisX: 760,
            axisY: 460,
            lapTime: 6000,
            delay: 3,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 300,
            axisX: 760,
            axisY: 460,
            lapTime: 6000,
            delay: 4.5,
        },
    ],
};
