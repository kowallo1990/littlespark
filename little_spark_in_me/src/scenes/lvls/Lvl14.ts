import { LvlConfig } from '../../objects/LvlConfig';

export const lvl14: LvlConfig = {
    sparkTime: state => state.wasOnWeak ? 1200 : 2500,
    spikes: [
        { x: 300, y: 50, repeat: 5, stepX: 250 },
    ],
};
