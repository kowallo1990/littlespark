import { LvlConfig } from '../../objects/LvlConfig';

// A shaft with an enemy moving up and down in the middle
export const lvl41: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obstacle_high', x: 700, y: 240, repeat: 3, stepY: 200 },
        { type: 'obstacle_high', x: 1200, y: 110, repeat: 3, stepY: 200 },
        { type: 'obsticle', x: 1105, y: 140, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 745, y: 270, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1105, y: 400, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 745, y: 530, repeat: 1, stepX: 50 },
        { type: 'obsticle', x: 1105, y: 660, repeat: 1, stepX: 50 },
    ],
    spikes: [
        { x: 1300, y: 50, repeat: 3, stepX: 100 },
    ],
    enemies: [
        {
            type: 'enemy_ground_vertical',
            x: 950,
            startY: 75,
            endY: 800,
            speed: 260,
        },
        {
            type: 'enemy_flying',
            x: 1500,
            y: 420,
            axisX: 300,
            axisY: 300,
            lapTime: 3500,
        },
    ],
};
