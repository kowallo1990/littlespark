import { LvlConfig } from '../../objects/LvlConfig';

// A parade, every enemy has its own pace. Two posts to rest on
export const lvl39: LvlConfig = {
    sparkTime: state => state.rest ? 700 : 1200,
    platforms: [
        { type: 'obsticle', x: 640, y: 140 },
        { type: 'obsticle', x: 1280, y: 140 },
    ],
    enemies: [
        {
            type: 'enemy_ground_horizontal',
            x: 700,
            y: 100,
            speed: 120,
            boundaries: { left: 250, right: 1720, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1000,
            y: 100,
            speed: 200,
            boundaries: { left: 250, right: 1720, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1300,
            y: 100,
            speed: 280,
            boundaries: { left: 250, right: 1720, y: 50 },
        },
        {
            type: 'enemy_ground_horizontal',
            x: 1600,
            y: 100,
            speed: 360,
            boundaries: { left: 250, right: 1720, y: 50 },
        },
    ],
};
