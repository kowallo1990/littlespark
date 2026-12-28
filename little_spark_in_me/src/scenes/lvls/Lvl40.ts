import { LvlConfig } from '../../objects/LvlConfig';

// More uses of the spark up to this point lead to the bad ending
const MAX_SPARK_COUNT = 120;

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
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 600,
            y: 100,
            speed: 200,
            boundaries: { left: 300, right: 1000, y: 50 },
        },
        {
            type: 'enemy_flying',
            x: 1550,
            y: 520,
            axisX: 300,
            axisY: 400,
            lapTime: 3500,
        },
    ],
    next: state => state.sparkCount > MAX_SPARK_COUNT ? 'BadEnding' : 'lvl41',
};
