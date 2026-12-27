import { LvlConfig } from '../../objects/LvlConfig';

export const lvl11: LvlConfig = {
    sparkTime: state => state.wasOnWeak ? 1200 : 2500,
    platforms: [
        { type: 'ground_short', x: 450, y: 60 },
        { type: 'ground_short', x: 650, y: 120 },
        { type: 'ground_short', x: 850, y: 180 },
        { type: 'obstacle_high', x: 1620, y: 280 },
    ],
    spikes: [
        { x: 1260, y: 50 },
        { x: 900, y: 340 },
        { x: 1560, y: 50 },
    ],
};
