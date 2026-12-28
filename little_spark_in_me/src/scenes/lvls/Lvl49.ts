import { LvlConfig } from '../../objects/LvlConfig';

// The last climb: every floor has different guards
export const lvl49: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    kid: { x: 100, y: 720 },
    platforms: [
        { type: 'ground_short', x: 1760, y: 120 },
        { type: 'ground_short', x: 160, y: 220, repeat: 4, stepX: 320 },
        { type: 'obsticle', x: 40, y: 330, repeat: 1, stepX: 50 },
        { type: 'ground_short', x: 480, y: 440, repeat: 4, stepX: 320 },
        { type: 'obsticle', x: 1830, y: 550, repeat: 1, stepX: 50 },
        { type: 'ground_short', x: 160, y: 660, repeat: 4, stepX: 320 },
    ],
    spikes: [
        { x: 700, y: 50 },
        { x: 1200, y: 50 },
        { x: 900, y: 260 },
        { x: 1100, y: 480 },
        { x: 100, y: 670 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 900,
            y: 100,
            speed: 200,
            boundaries: { left: 350, right: 1550, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 700,
            y: 300,
            speed: 240,
            boundaries: { left: 400, right: 1500, y: 280 },
        },
        {
            type: 'enemy_ground_vertical',
            x: 700,
            startY: 492,
            endY: 620,
            speed: 120,
        },
        {
            type: 'enemy_ground_vertical',
            x: 1400,
            startY: 492,
            endY: 620,
            speed: 160,
            delay: 0.4,
        },
        {
            type: 'enemy_flying',
            x: 1200,
            y: 790,
            axisX: 400,
            axisY: 200,
            lapTime: 3000,
        },
        {
            type: 'enemy_flying',
            x: 600,
            y: 790,
            axisX: 400,
            axisY: 200,
            lapTime: 3000,
            delay: 0.8,
        },
    ],
    next: state => state.usedSpark ? 'GoodEnding' : 'Chance',
};
