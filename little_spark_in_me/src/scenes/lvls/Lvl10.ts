import { LvlConfig } from '../../objects/LvlConfig';

export const lvl10: LvlConfig = {
    platforms: [
        { type: 'obsticle', x: 560, y: 50 },
        { type: 'obsticle', x: 1360, y: 50 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 100,
            boundaries: { left: 570, right: 1350, y: 50 },
        },
    ],
    next: state => state.usedSpark ? 'Weaker' : 'lvl11',
};
