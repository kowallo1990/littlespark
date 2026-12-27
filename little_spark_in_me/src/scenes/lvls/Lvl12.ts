import { LvlConfig } from '../../objects/LvlConfig';

export const lvl12: LvlConfig = {
    sparkTime: state => state.wasOnWeak ? 1200 : 2500,
    platforms: [
        { type: 'obsticle', x: 300, y: 140 },
        { type: 'obsticle', x: 300, y: 90 },
        { type: 'obsticle', x: 300, y: 60 },
        { type: 'obsticle', x: 400, y: 140, repeat: 13, stepX: 100 },
    ],
    spikes: [
        { x: 300, y: 50 },
        { x: 500, y: 50 },
        { x: 700, y: 50 },
        { x: 800, y: 50 },
        { x: 1100, y: 50 },
        { x: 1200, y: 50 },
        { x: 1500, y: 50 },
        { x: 1550, y: 50 },
        { x: 1800, y: 140 },
        { x: 1900, y: 140 },
    ],
};
