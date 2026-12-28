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
    // The first one guards the climb, the others the jump over the spikes
    enemies: [
        {
            type: 'enemy_flying',
            x: 230,
            y: 400,
            axisX: 240,
            axisY: 400,
            lapTime: 4000,
        },
        {
            type: 'enemy_flying',
            x: 1080,
            y: 640,
            axisX: 300,
            axisY: 240,
            lapTime: 3000,
        },
        {
            type: 'enemy_flying',
            x: 1400,
            y: 500,
            axisX: 300,
            axisY: 340,
            lapTime: 3600,
        },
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
