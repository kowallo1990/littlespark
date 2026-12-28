import { LvlConfig } from '../../objects/LvlConfig';

export const lvl50: LvlConfig = {
    sparkTime: 500,
    canUseSpark: false,
    kid: { texture: 'player' },
    platforms: [
        { type: 'obstacle_high', x: 560, y: 110, repeat: 2, stepY: 200 },
        { type: 'ground_short', x: 660, y: 510 },
        { type: 'obsticle', x: 440, y: 90 },
        { type: 'obsticle', x: 390, y: 190 },
        { type: 'obsticle', x: 440, y: 290 },
        { type: 'obsticle', x: 390, y: 390 },
        { type: 'obsticle', x: 440, y: 490 },
    ],
    spikes: [
        { x: 1060, y: 50, repeat: 6, stepX: 100 },
        { x: 1920, y: 50 },
    ],
    // Guards the landing next to the wife
    enemies: [
        {
            type: 'enemy_flying',
            x: 1640,
            y: 300,
            axisX: 240,
            axisY: 240,
            lapTime: 2600,
        },
    ],
    next: 'BestEnding',
};
