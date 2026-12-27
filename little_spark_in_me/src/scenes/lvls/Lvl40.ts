import { GAME_WIDTH, GAME_HEIGHT } from '../../js/common';
import { LvlPrototype } from '../../objects/LvlPrototype'

export class Lvl40 extends LvlPrototype
{
    text: any; 
    playerCanMove: boolean = true;
    platforms: any;
    player: any;
    kid: any;
    cursors: any;
    spikes: any;

    constructor ()
    {
        super('lvl40', true);
    }

    create ()
    {
        this.text = this.add.text(this.makeScale(100), this.makeScale(100), 'Level 40', { fontSize: '32px', color: '#fff' });
        this.text.depth = 101
        
        this.constructTheSceene(this.playerMadeRest ? 700 : 1200)

        this.platforms = this.physics.add.staticGroup()
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(310), GAME_HEIGHT-this.makeScale(110), 'obstacle_high').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(310), GAME_HEIGHT-this.makeScale(310), 'obstacle_high').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(310), GAME_HEIGHT-this.makeScale(510), 'obstacle_high').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(310), GAME_HEIGHT-this.makeScale(710), 'obstacle_high').setScale(this.makeScale(1)).refreshBody();

        this.platforms.create(GAME_WIDTH/2 + this.makeScale(220), GAME_HEIGHT - this.makeScale(90), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(270), GAME_HEIGHT - this.makeScale(190), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(220), GAME_HEIGHT - this.makeScale(290), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(270), GAME_HEIGHT - this.makeScale(390), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(220), GAME_HEIGHT - this.makeScale(490), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(270), GAME_HEIGHT - this.makeScale(590), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(220), GAME_HEIGHT - this.makeScale(690), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(GAME_WIDTH/2 + this.makeScale(270), GAME_HEIGHT - this.makeScale(790), 'obsticle').setScale(this.makeScale(1)).refreshBody();

        this.player = this.physics.add.sprite(this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'player').setScale(this.makeScale(1));
        this.makePlayer(this.player)

        this.physics.add.collider(this.player, this.platforms);
        this.cursors = this.input.keyboard!.createCursorKeys()

        this.kid  = this.physics.add.sprite(GAME_WIDTH - this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'kid').setScale(this.makeScale(1));
        this.makePlayer(this.kid);
        this.physics.add.collider(this.kid, this.platforms);

        this.physics.add.overlap(this.player, this.kid, () => {
            this.scene.start('lvl41', {
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest,
                wasOnWeak: this.playerWasOnWeak
            });
        }, undefined, this);

        //spikes

        this.spikes = this.physics.add.group({
            key: 'spikes',
            repeat: 6,
            setXY: { x: GAME_WIDTH/2 + this.makeScale(100), y:  GAME_HEIGHT - this.makeScale(50), stepX: 100 }
        });

        this.physics.add.overlap(this.player, this.spikes, () => {
            this.scene.start('Hurt', { 
                lvl: 'lvl40',
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest,
                wasOnWeak: this.playerWasOnWeak
                });
        }, undefined, this);
    }

    update() {
        this.createMovement(this.player, this.cursors)
    }
}