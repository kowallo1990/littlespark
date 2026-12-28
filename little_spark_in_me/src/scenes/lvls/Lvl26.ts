import { LvlConfig } from '../../objects/LvlConfig';

// Three islands over a spike pit, an enemy flies between them
export const lvl26: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'ground_short', x: 450, y: 140 },
        { type: 'ground_short', x: 960, y: 220 },
        { type: 'ground_short', x: 1470, y: 140 },
    ],
    spikes: [
        { x: 300, y: 50, repeat: 13, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 960,
            y: 360,
            axisX: 700,
            axisY: 160,
            lapTime: 4000,
        },
    ],
};
