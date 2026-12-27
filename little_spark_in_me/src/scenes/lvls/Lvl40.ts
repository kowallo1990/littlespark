import { LvlConfig } from '../../objects/LvlConfig';

export const lvl40: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obstacle_high', x: 1270, y: 110, repeat: 3, stepY: 200 },
        { type: 'obsticle', x: 1180, y: 90, repeat: 3, stepY: 200 },
        { type: 'obsticle', x: 1230, y: 190, repeat: 3, stepY: 200 },
    ],
    spikes: [
        { x: 1060, y: 50, repeat: 6, stepX: 100 },
    ],
};
