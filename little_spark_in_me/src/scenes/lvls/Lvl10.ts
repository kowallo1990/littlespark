import { GAME_WIDTH, GAME_HEIGHT } from '../../js/common';
import { LvlPrototype } from '../../objects/LvlPrototype'

export class Lvl10 extends LvlPrototype
{
    text: any; 
    playerCanMove: boolean = true;
    platforms: any;
    player: any;
    kid: any;
    cursors: any;
    enemy: any;

    constructor ()
    {
        super('lvl10', true);
    }

    create ()
    {
        this.text = this.add.text(this.makeScale(100), this.makeScale(100), 'Level 10', { fontSize: '32px', color: '#fff' });
        this.text.depth = 101
        
        this.constructTheSceene()

        this.platforms = this.physics.add.staticGroup()
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2-this.makeScale(400), GAME_HEIGHT-this.makeScale(50), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2+this.makeScale(400), GAME_HEIGHT-this.makeScale(50), 'obsticle').setScale(this.makeScale(1)).refreshBody();

        this.player = this.physics.add.sprite(this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'player').setScale(this.makeScale(1)).refreshBody();
        this.makePlayer(this.player)

        this.physics.add.collider(this.player, this.platforms);
        this.cursors = this.input.keyboard!.createCursorKeys()

        this.kid  = this.physics.add.sprite(GAME_WIDTH - this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'kid').setScale(this.makeScale(1));
        this.makePlayer(this.kid);
        this.physics.add.collider(this.kid, this.platforms);

        this.physics.add.overlap(this.player, this.kid, () => {
            this.scene.start(this.playerUsedSpark ? 'Weaker' : 'lvl11', {
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest,
                wasOnWeak: this.playerUsedSpark
            });
        }, undefined, this);

        //enemy
        this.enemy = this.createEnemy({
            type: 'enemy_ground_horizontal',
            x: this.makeScale(900),
            y: GAME_HEIGHT - this.makeScale(100),
            scale: this.makeScale(1)
        }, this.platforms)

        this.physics.add.overlap(this.enemy, this.player, () => {
            this.scene.start('HurtEnemy', { 
                lvl: 'lvl10',
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest,
            });
        }, undefined, this);



        this.enemy.createEnemyBoundaries(GAME_WIDTH/2-this.makeScale(390), GAME_HEIGHT-this.makeScale(50), GAME_WIDTH/2+this.makeScale(390), GAME_HEIGHT-this.makeScale(50))
    }

    update() {
        this.createMovement(this.player, this.cursors)
    }
}