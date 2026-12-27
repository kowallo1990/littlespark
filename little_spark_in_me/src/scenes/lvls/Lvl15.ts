import { LvlConfig } from '../../objects/LvlConfig';

export const lvl15: LvlConfig = {
    sparkTime: state => state.wasOnWeak ? 1200 : 2500,
    spikes: [
        { x: 300, y: 50, repeat: 5, stepX: 250 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 100,
            boundaries: { left: 0, right: 1820, y: 50 },
        },
    ],
    next: state => state.wasOnWeak ? 'Choice' : 'lvl16',
};
