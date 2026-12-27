import { LvlConfig } from '../../objects/LvlConfig';

export const lvl17: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obstacle_high', x: 650, y: 110 },
        { type: 'obstacle_high', x: 1270, y: 110, repeat: 1, stepY: 200 },
        { type: 'obsticle', x: 610, y: 90 },
        { type: 'obsticle', x: 1180, y: 90 },
        { type: 'obsticle', x: 1230, y: 190 },
        { type: 'obsticle', x: 1180, y: 290 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 100,
            boundaries: { left: 660, right: 1160, y: 50 },
        },
    ],
    next: state => state.rest ? 'BadEnding' : 'lvl18',
};
