import { LvlConfig } from '../../objects/LvlConfig';

// The way down over a spike pit, the kid is hidden under a roof
export const lvl30: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    player: { x: 100, y: 800 },
    kid: { x: 1820, y: 60 },
    platforms: [
        { type: 'ground_short', x: 160, y: 740 },
        { type: 'ground_short', x: 620, y: 560 },
        { type: 'ground_short', x: 1000, y: 360 },
        { type: 'ground_short', x: 1330, y: 120 },
        { type: 'ground_short', x: 1760, y: 200 },
    ],
    spikes: [
        { x: 50, y: 50, repeat: 14, stepX: 100 },
        { x: 1650, y: 240, repeat: 2, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_flying',
            x: 850,
            y: 620,
            axisX: 260,
            axisY: 220,
            lapTime: 3000,
        },
        {
            type: 'enemy_flying',
            x: 1300,
            y: 380,
            axisX: 300,
            axisY: 260,
            lapTime: 3500,
            delay: 0.5,
        },
    ],
};
