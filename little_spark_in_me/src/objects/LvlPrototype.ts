import { GAME_WIDTH, GAME_HEIGHT } from '../js/common';
import { Enemy } from './Enemy';
import { LvlConfig, LvlEnemyConfig, LvlState, PlatformConfig, Position, Row } from './LvlConfig';
import { Input, Physics, Scene, Scenes, Types } from 'phaser';

const LINE_COLOR = 0xff0000;
const LINE_THICKNESS = 10;
const LINE_CORNER_GAP = 100; // distance between the line ends and the screen corners
const LINE_IDLE_ALPHA = 0.3;
const MIN_MOVEMENT = 0.1; // px per physics step, ignores collision rounding

const PLAYER_GRAVITY = 300;
const HEAVY_GRAVITY = 4000; // above HEAVY_PLATFORM, a jump is ~13 times lower
const HEAVY_PLATFORM: PlatformConfig['type'] = 'ground_high_gravity';

const DEFAULT_SPARK_TIME = 2000; // ms
const DEFAULT_PLAYER = { x: 100, y: 100 };
const DEFAULT_KID = { x: GAME_WIDTH - 100, y: 100, texture: 'kid' };

// Heights in LvlConfig are counted from the bottom of the screen, Phaser counts from the top
const fromBottom = (y: number) => GAME_HEIGHT - y;

export class LvlPrototype extends Scene
{
    playerCanMove: boolean;
    private leaving: boolean; // the next scene is already starting
    playerUsedSpark: boolean;
    playerSparkCount: number;
    playerMadeRest: boolean;
    playerWasOnWeak: boolean;
    platforms: Physics.Arcade.StaticGroup;
    player: Physics.Arcade.Sprite;
    kid: Physics.Arcade.Sprite;
    cursors: Types.Input.Keyboard.CursorKeys;

    constructor (private lvlNumber: number, private config: LvlConfig)
    {
        super(`lvl${lvlNumber}`);
    }

    init (data: Partial<LvlState>)
    {
        this.playerCanMove = true;
        this.leaving = false;
        this.playerUsedSpark = data.usedSpark ?? false;
        this.playerSparkCount = data.sparkCount ?? 0;
        this.playerMadeRest = data.rest ?? false;
        this.playerWasOnWeak = data.wasOnWeak ?? false;
    }

    create ()
    {
        const { platforms = [], spikes = [], enemies = [], sparkTime = DEFAULT_SPARK_TIME, canUseSpark } = this.config;
        const kid = { ...DEFAULT_KID, ...this.config.kid };

        this.add.text(100, 100, `Level ${this.lvlNumber}`, { fontSize: '32px', color: '#fff' }).setDepth(101);

        this.constructTheSceene(typeof sparkTime === 'function' ? sparkTime(this.state) : sparkTime, canUseSpark);

        this.cursors = this.input.keyboard!.createCursorKeys();
        this.input.keyboard!.on('keydown-ESC', (event: KeyboardEvent) => {
            // Holding the key would open and close the save screen in a loop
            if (event.repeat) return

            event.stopPropagation(); // the save screen must not get the same press
            this.pauseGame();
        });
        this.createPlatforms(platforms);
        this.player = this.createCharacter('player', this.config.player ?? DEFAULT_PLAYER);
        this.kid = this.createCharacter(kid.texture, kid);
        this.physics.add.overlap(this.player, this.kid, () => this.goToNext());

        if (spikes.length) this.createSpikes(spikes);
        enemies.forEach(enemy => this.createEnemy(enemy));

        this.playAmbient();
    }

    // One looped sound shared by all levels, so it goes on from the same moment in the next level.
    // It is silent outside the levels and on the save screen (the level sleeps then).
    private playAmbient() {
        const ambient = this.sound.get('cave') ?? this.sound.add('cave', { loop: true });
        const pause = () => { ambient.pause() };
        const play = () => { if (!ambient.resume()) ambient.play() };

        play();
        this.events.on(Scenes.Events.SLEEP, pause);
        this.events.on(Scenes.Events.WAKE, play);
        this.events.once(Scenes.Events.SHUTDOWN, () => {
            pause();
            // Scene events outlive a restart of the scene
            this.events.off(Scenes.Events.SLEEP, pause);
            this.events.off(Scenes.Events.WAKE, play);
        });
    }

    update ()
    {
        this.createMovement(this.player, this.cursors);
        this.player.setGravityY(this.isAboveHeavyPlatform() ? HEAVY_GRAVITY : PLAYER_GRAVITY);
    }

    // At any height, also when the player only partly hangs over the platform
    private isAboveHeavyPlatform() {
        const player = this.player.body!;

        return (this.platforms.getChildren() as Physics.Arcade.Sprite[]).some(({ texture, body }) =>
            texture.key === HEAVY_PLATFORM
            && player.right > body!.left
            && player.left < body!.right
            && player.bottom <= body!.top + 1 // 1px for collision rounding
        )
    }

    private get state(): LvlState {
        return {
            usedSpark: this.playerUsedSpark,
            sparkCount: this.playerSparkCount,
            rest: this.playerMadeRest,
            wasOnWeak: this.playerWasOnWeak
        }
    }

    // The level sleeps (no updates, no rendering) until the save screen wakes it up
    private pauseGame() {
        if (this.leaving) return

        this.scene.launch('SaveGame', { level: this.lvlNumber, state: this.state });
        this.scene.sleep();
    }

    private goToNext() {
        this.leaving = true;
        const { next = `lvl${this.lvlNumber + 1}` } = this.config;

        this.scene.start(typeof next === 'function' ? next(this.state) : next, this.state);
    }

    // The hurt scene sends the player back to this level
    private hurtPlayer(hurtScene: 'Hurt' | 'HurtEnemy') {
        this.leaving = true;
        this.scene.start(hurtScene, { lvl: `lvl${this.lvlNumber}`, ...this.state });
    }

    private createPlatforms(platforms: PlatformConfig[]) {
        this.platforms = this.physics.add.staticGroup();
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long');
        platforms.forEach(platform => this.addRow(this.platforms, platform.type, platform));
    }

    private createSpikes(spikes: (Position & Row)[]) {
        // Not a static group: static spikes share the collision tree with platforms,
        // which changes how the player collides where platforms overlap (e.g. lvl50)
        const group = this.physics.add.group();
        spikes.forEach(spike => this.addRow(group, 'spikes', spike));

        this.physics.add.overlap(this.player, group, () => this.hurtPlayer('Hurt'));
    }

    private addRow(group: Physics.Arcade.StaticGroup | Physics.Arcade.Group, texture: string, { x, y, repeat = 0, stepX = 0, stepY = 0 }: Position & Row) {
        for (let i = 0; i <= repeat; i++) {
            group.create(x + i * stepX, fromBottom(y + i * stepY), texture);
        }
    }

    // platforms have to be created first
    private createCharacter(texture: string, { x, y }: Position) {
        const character = this.physics.add.sprite(x, fromBottom(y), texture);

        this.makePlayer(character);
        this.physics.add.collider(character, this.platforms);

        return character
    }

    useTheSpark(black: any, time: number, canUseSpark: boolean) {
        if (!this.playerCanMove || !canUseSpark) return 

        this.playerUsedSpark = true;
        this.playerSparkCount++;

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

        // Scene clock, so it stops together with the paused level
        this.time.delayedCall(time, () => {
            this.playerCanMove = true
        })
    }

    constructTheSceene(time: number, canUseSpark:boolean = true) {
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

        this.input.keyboard!.on('keydown-SPACE', () => {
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

        let last: { x: number, y: number } | null = null;

        // WORLD_STEP fires after collisions are resolved, so pushing against a wall gives no movement.
        // The listener is removed together with the physics world when the scene shuts down.
        this.physics.world.on(Phaser.Physics.Arcade.Events.WORLD_STEP, () => {
            if (!this.player?.body) return

            const { x, y } = this.player.body.position;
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
        player.body.setGravityY(PLAYER_GRAVITY)
    }
    
    createMovement(player: any, cursors: any) {
        if(player && cursors) {
            // Read every frame, so a press made in the air is dropped and holding the key doesn't repeat the jump
            const jumpPressed = Input.Keyboard.JustDown(cursors.up);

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
            
            if (jumpPressed && player.body.touching.down 
                && this.playerCanMove
            )
                {
                    player.setVelocityY(-330);
                }
        }
    }

    private createEnemy({ boundaries, ...config }: LvlEnemyConfig) {
        if (config.type === 'enemy_ground_vertical') {
            if (config.startY !== undefined) config.startY = fromBottom(config.startY);
            if (config.endY !== undefined) config.endY = fromBottom(config.endY);
        } else {
            config.y = fromBottom(config.y);
        }

        const enemy = new Enemy(this, config);

        // Other enemies don't walk on platforms
        if (config.type === 'enemy_ground_horizontal') {
            this.physics.add.collider(enemy, this.platforms);
        }

        this.physics.add.overlap(this.player, enemy, () => this.hurtPlayer('HurtEnemy'));

        if (boundaries) {
            const y = fromBottom(boundaries.y);
            enemy.createEnemyBoundaries(boundaries.left, y, boundaries.right, y);
        }
    }
}
