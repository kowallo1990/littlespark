import { GAME_WIDTH, GAME_HEIGHT } from '../js/common';
import { Scene } from 'phaser';

const LINE_COLOR = 0xff0000;
const LINE_THICKNESS = 10;
const LINE_CORNER_GAP = 100; // distance between the line ends and the screen corners
const LINE_IDLE_ALPHA = 0.3;
const MIN_MOVEMENT = 0.1; // px per physics step, ignores collision rounding

export class LvlPrototype extends Scene
{
        playerCanMove: boolean;
        playerUsedSpark: boolean;
        playerMadeRest: boolean;
        playerWasOnWeak: boolean
        trackedPlayer: any;

        constructor (key: string, playerMove: boolean)
    {
        super(key);
        this.playerCanMove= playerMove;
    }

    init (data: any)
    {
        this.playerUsedSpark = data.usedSpark ? data.usedSpark :  false;
        this.playerMadeRest = data.rest ? data.rest : false;
        this.playerWasOnWeak = data.wasOnWeak ? data.wasOnWeak : false
    }

    create ()
    {
    }

    useTheSpark(black: any, time: number, canUseSpark: boolean) {
        if (!this.playerCanMove || !canUseSpark) return 

        this.playerUsedSpark = true;

        this.playerCanMove = false

        this.tweens.add({
            targets: black,
            alpha: { from: 1, to: 0 },
            ease: 'Sine.InOut',
            duration: 500,
            repeat: 0,
            onComplete: () => {
                this.tweens.add({
                    targets: black,
                    alpha: { from: 0, to: 1 },
                    ease: 'Sine.InOut',
                    duration: time-500,
                    repeat: 0,
                });
            }
        });

        setTimeout(() => {
            this.playerCanMove = true
        }, time)
    }

    constructTheSceene(time:number = 2000, canUseSpark:boolean = true) {
        let camera = this.cameras.main;
        camera.setBackgroundColor('#fff')

        let black = this.make.image({
            x: GAME_WIDTH/2,
            y: GAME_HEIGHT/2,
            key: 'dark',
            scale : {
                x: 1,
                y: 1
            },
        });

        black.depth = 100;

        this.input.keyboard.on('keydown-SPACE', () => {
            this.useTheSpark(black, time, canUseSpark)
        })

        this.createMovementLines()
    }

    // Lines at the screen edges, opaque only while the player really changes position in their direction
    createMovementLines() {
        const horizontal = GAME_WIDTH - 2 * LINE_CORNER_GAP;
        const vertical = GAME_HEIGHT - 2 * LINE_CORNER_GAP;
        const offset = LINE_THICKNESS / 2;

        const makeLine = (x: number, y: number, width: number, height: number) =>
            this.add.rectangle(x, y, width, height, LINE_COLOR)
                .setAlpha(LINE_IDLE_ALPHA)
                .setScrollFactor(0)
                .setDepth(101); // above the darkness

        const left = makeLine(offset, GAME_HEIGHT/2, LINE_THICKNESS, vertical);
        const right = makeLine(GAME_WIDTH - offset, GAME_HEIGHT/2, LINE_THICKNESS, vertical);
        const up = makeLine(GAME_WIDTH/2, offset, horizontal, LINE_THICKNESS);
        const down = makeLine(GAME_WIDTH/2, GAME_HEIGHT - offset, horizontal, LINE_THICKNESS);

        this.trackedPlayer = null; // set by createMovement
        let last: { x: number, y: number } | null = null;

        // WORLD_STEP fires after collisions are resolved, so pushing against a wall gives no movement.
        // The listener is removed together with the physics world when the scene shuts down.
        this.physics.world.on(Phaser.Physics.Arcade.Events.WORLD_STEP, () => {
            if (!this.trackedPlayer?.body) return

            const { x, y } = this.trackedPlayer.body.position;
            const dx = last ? x - last.x : 0;
            const dy = last ? y - last.y : 0;
            last = { x, y };

            left.setAlpha(dx < -MIN_MOVEMENT ? 1 : LINE_IDLE_ALPHA);
            right.setAlpha(dx > MIN_MOVEMENT ? 1 : LINE_IDLE_ALPHA);
            up.setAlpha(dy < -MIN_MOVEMENT ? 1 : LINE_IDLE_ALPHA);
            down.setAlpha(dy > MIN_MOVEMENT ? 1 : LINE_IDLE_ALPHA);
        });
    }

    makePlayer(player: any) {
        player.setCollideWorldBounds(true);
        player.body.setGravityY(300)
    }
    
    createMovement(player: any, cursors: any) {
        this.trackedPlayer = player;

        if(player && cursors) {
            if (cursors.left.isDown 
                && this.playerCanMove
            )
                {
                    player.setVelocityX(-500);
                }
            else if (cursors.right.isDown 
                && this.playerCanMove
            )
                {
                    player.setVelocityX(500);
                }
            else
                {
                    player.setVelocityX(0);
                }
            
            if (cursors.up.isDown && player.body.touching.down 
                && this.playerCanMove
            )
                {
                    player.setVelocityY(-330);
                }
        }
    }

    createEnemyAnimation() {
        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('enemy', { start: 0, end: 1 }),
            frameRate: 1,
            repeat: -1
        });
        
        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('enemy_right', { start: 1, end: 1 }),
            frameRate: 1,
            repeat: -1
        });
    }

    createEnemyBoundaries(enemy: any, enemyBlocksLeft: any, enemyBlocksRight: any, leftX: number, leftY: number, rightX: number, rightY: number) {
        enemyBlocksLeft = this.physics.add.staticGroup()
        enemyBlocksLeft.create(leftX,leftY, 'enemy_boundary').setScale(this.makeScale(1)).refreshBody();
        this.physics.add.collider(enemy, enemyBlocksLeft, () => {
            enemy.setVelocityX(160)
        });

        enemyBlocksRight = this.physics.add.staticGroup()
        enemyBlocksRight.create(rightX, rightY, 'enemy_boundary').setScale(this.makeScale(1)).refreshBody();
        this.physics.add.collider(enemy, enemyBlocksRight, () => {
            enemy.setVelocityX(-160)
        });        
    }


    makeScale(size: number) {
        return size
    }
}
