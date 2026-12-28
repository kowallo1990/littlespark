import { LvlConfig } from '../../objects/LvlConfig';

// Three mills over the spikes
export const lvl32: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    spikes: [
        { x: 500, y: 50 },
        { x: 960, y: 50 },
        { x: 1420, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 500,
            y: 420,
            axisX: 280,
            axisY: 220,
            lapTime: 2500,
        },
        {
            type: 'enemy_flying',
            x: 960,
            y: 420,
            axisX: 280,
            axisY: 420,
            lapTime: 2500,
            delay: 0.3,
        },
        {
            type: 'enemy_flying',
            x: 1420,
            y: 420,
            axisX: 280,
            axisY: 420,
            lapTime: 2500,
            delay: 0.6,
        },
    ],
};
