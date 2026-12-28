import { LvlConfig } from '../../objects/LvlConfig';

// Two wheels of three enemies each, spikes in the middle of both
export const lvl47: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    spikes: [
        { x: 600, y: 50 },
        { x: 1320, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 600,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
        },
        {
            type: 'enemy_flying',
            x: 600,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
            delay: 1.5,
        },
        {
            type: 'enemy_flying',
            x: 600,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
            delay: 3,
        },
        {
            type: 'enemy_flying',
            x: 1320,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
        },
        {
            type: 'enemy_flying',
            x: 1320,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
            delay: 1.5,
        },
        {
            type: 'enemy_flying',
            x: 1320,
            y: 270,
            axisX: 480,
            axisY: 380,
            lapTime: 4500,
            delay: 3,
        },
    ],
};
