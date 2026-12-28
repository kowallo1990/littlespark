import { GAME_HEIGHT } from '../js/common';
import { Physics, Scene } from 'phaser';

export type EnemyConfig =
    // Walks left and right, call createEnemyBoundaries to set where it turns back
    | { type: 'enemy_ground_horizontal', x: number, y: number, scale?: number, speed?: number }
    // Moves between startY and endY (sprite centre), by default from the ground to the top of the screen.
    // delay: seconds it waits at startY before the first move
    | { type: 'enemy_ground_vertical', x: number, startY?: number, endY?: number, scale?: number, speed?: number, delay?: number }
    // Flies along an ellipse with its centre in x, y. axisX and axisY are its full width and height in px.
    // delay: seconds it waits at the right end of the ellipse before the first move
    | { type: 'enemy_flying', x: number, y: number, axisX?: number, axisY?: number, scale?: number, lapTime?: number, delay?: number };

export type EnemyType = EnemyConfig['type'];

const TEXTURES: Record<EnemyType, { left: string, right: string }> = {
    enemy_ground_horizontal: { left: 'enemy', right: 'enemy_right' },
    enemy_ground_vertical: { left: 'enemy2', right: 'enemy2_right' }, // left = up, right = down
    enemy_flying: { left: 'enemy3', right: 'enemy3' },
};

const DEFAULT_SPEED = 160;
const DEFAULT_AXIS_X = 100;
const DEFAULT_AXIS_Y = 50;
const DEFAULT_LAP_TIME = 3000; // ms

export class Enemy extends Physics.Arcade.Sprite
{
    enemyType: EnemyType;
    // Movement that has to be updated every frame, depends on the enemy type
    private move: ((delta: number) => void) | null = null;
    private speed: number = DEFAULT_SPEED;

    constructor (scene: Scene, config: EnemyConfig)
    {
        super(scene, config.x, 0, TEXTURES[config.type].left);

        this.enemyType = config.type;
        this.setScale(config.scale ?? 1);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.createEnemyAnimation();

        switch (config.type) {
            case 'enemy_ground_horizontal':
                this.startHorizontal(config.y, config.speed);
                break;
            case 'enemy_ground_vertical':
                this.startVertical(config.startY, config.endY, config.speed, config.delay);
                break;
            case 'enemy_flying':
                this.startFlying(config.x, config.y, config.axisX, config.axisY, config.lapTime, config.delay);
                break;
        }
    }

    preUpdate (time: number, delta: number)
    {
        super.preUpdate(time, delta);
        this.move?.(delta);
    }

    createEnemyAnimation() {
        for (const direction of ['left', 'right'] as const) {
            const key = this.animationKey(direction);

            // Animations are shared by all scenes
            if (this.scene.anims.exists(key)) continue

            this.scene.anims.create({
                key,
                frames: [{ key: TEXTURES[this.enemyType][direction] }],
                frameRate: 1,
                repeat: -1
            });
        }
    }

    // Invisible blocks that turn the horizontal enemy back
    createEnemyBoundaries(leftX: number, leftY: number, rightX: number, rightY: number) {
        const addBlock = (x: number, y: number, onHit: () => void) => {
            const block = this.scene.physics.add.staticGroup();
            block.create(x, y, 'enemy_boundary');
            this.scene.physics.add.collider(this, block, onHit);
        };

        addBlock(leftX, leftY, () => this.walk('right'));
        addBlock(rightX, rightY, () => this.walk('left'));
    }

    private animationKey(direction: 'left' | 'right') {
        return `${this.enemyType}_${direction}`
    }

    private walk(direction: 'left' | 'right') {
        this.setVelocityX(direction === 'left' ? -this.speed : this.speed);
        this.play(this.animationKey(direction), true);
    }

    private startHorizontal(y: number, speed: number = DEFAULT_SPEED) {
        this.speed = speed;
        this.setY(y);
        this.setCollideWorldBounds(true);
        this.setGravityY(300);
        this.walk('left');
    }

    private startVertical(startY: number = this.groundY(), endY: number = this.displayHeight / 2, speed: number = DEFAULT_SPEED, delay: number = 0) {
        const top = Math.min(startY, endY);
        const bottom = Math.max(startY, endY);

        const firstDirection = endY < startY ? 'up' : 'down';
        let waitTime = delay * 1000; // ms

        const go = (direction: 'up' | 'down') => {
            this.setVelocityY(direction === 'up' ? -speed : speed);
            this.play(this.animationKey(direction === 'up' ? 'left' : 'right'), true);
        };

        this.setY(startY);
        if (waitTime > 0) this.play(this.animationKey(firstDirection === 'up' ? 'left' : 'right'));
        else go(firstDirection);

        this.move = (delta: number) => {
            if (waitTime > 0) {
                waitTime -= delta;
                if (waitTime <= 0) go(firstDirection);
                return
            }

            const velocityY = this.body!.velocity.y;

            if (velocityY < 0 && this.y <= top) go('down')
            else if (velocityY > 0 && this.y >= bottom) go('up')
        };
    }

    private startFlying(x: number, y: number, axisX: number = DEFAULT_AXIS_X, axisY: number = DEFAULT_AXIS_Y, lapTime: number = DEFAULT_LAP_TIME, delay: number = 0) {
        let angle = 0;
        let waitTime = delay * 1000; // ms

        this.move = (delta: number) => {
            if (waitTime > 0) {
                waitTime -= delta;
                return
            }

            angle = (angle + delta / lapTime * Math.PI * 2) % (Math.PI * 2);
            this.setPosition(x + Math.cos(angle) * axisX / 2, y + Math.sin(angle) * axisY / 2);
        };
        this.setPosition(x + axisX / 2, y);
        this.play(this.animationKey('left'));
    }

    // Y of the enemy standing on 'ground_long', which is centred on the bottom edge of the screen
    private groundY() {
        const groundHeight = this.scene.textures.getFrame('ground_long').height;

        return GAME_HEIGHT - groundHeight / 2 - this.displayHeight / 2
    }
}
