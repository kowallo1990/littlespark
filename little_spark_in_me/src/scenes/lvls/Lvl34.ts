import { LvlConfig } from '../../objects/LvlConfig';

// Heavy platforms over a spike pit, it is not possible to jump from them
export const lvl34: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_short', x: 350, y: 150 },
        { type: 'ground_high_gravity', x: 720, y: 250 },
        { type: 'ground_short', x: 1080, y: 150 },
        { type: 'ground_high_gravity', x: 1450, y: 250 },
    ],
    spikes: [
        { x: 300, y: 50, repeat: 13, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 720,
            y: 350,
            axisX: 240,
            axisY: 150,
            lapTime: 2600,
        },
        {
            type: 'enemy_flying',
            x: 1450,
            y: 350,
            axisX: 240,
            axisY: 150,
            lapTime: 2600,
            delay: 0.7,
        },
    ],
};
