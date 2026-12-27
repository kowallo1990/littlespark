import { LvlConfig } from '../../objects/LvlConfig';

export const lvl49: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    spikes: [
        { x: 1820, y: 30 },
    ],
    next: state => state.usedSpark ? 'GoodEnding' : 'Chance',
};
