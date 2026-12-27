import { LvlConfig } from '../../objects/LvlConfig';

export const lvl16: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obsticle', x: 400, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 750, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1150, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1550, y: 140, repeat: 1, stepX: 50 },
    ],
    spikes: [
        { x: 300, y: 50, repeat: 14, stepX: 100 },
    ],
};
