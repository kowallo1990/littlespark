import { GAME_WIDTH, GAME_HEIGHT } from '../../js/common';
import { LvlPrototype } from '../../objects/LvlPrototype'

export class Lvl16 extends LvlPrototype
{
    text: any; 
    playerCanMove: boolean = true;
    platforms: any;
    player: any;
    kid: any;
    cursors: any;
    spikes: any;
    smallPlatforms: any;

    constructor ()
    {
        super('lvl16', true);
    }

    create ()
    {
        this.text = this.add.text(this.makeScale(100), this.makeScale(100), 'Level 16', { fontSize: '32px', color: '#fff' });
        this.text.depth = 101
        
        this.constructTheSceene(this.playerMadeRest ? 700 : 1200)

        this.platforms = this.physics.add.staticGroup()
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(400), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(450), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(750), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(800), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(1150), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(1200), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(1550), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(1600), GAME_HEIGHT - this.makeScale(140), 'obsticle').setScale(this.makeScale(1)).refreshBody();

        this.player = this.physics.add.sprite(this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'player').setScale(this.makeScale(1));
        this.makePlayer(this.player)

        this.physics.add.collider(this.player, this.platforms);
        this.cursors = this.input.keyboard!.createCursorKeys()

        this.kid  = this.physics.add.sprite(GAME_WIDTH - this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'kid').setScale(this.makeScale(1));
        this.makePlayer(this.kid);
        this.physics.add.collider(this.kid, this.platforms);

        this.physics.add.overlap(this.player, this.kid, () => {
            this.scene.start('lvl17', {
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest,
                wasOnWeak: this.playerWasOnWeak
            });
        }, undefined, this);

        //spikes

        this.spikes = this.physics.add.group({
            key: 'spikes',
            repeat: 14,
            setXY: { x: this.makeScale(300), y:  GAME_HEIGHT - this.makeScale(50), stepX: 100 }
        });

        this.physics.add.overlap(this.player, this.spikes, () => {
            this.scene.start('Hurt', { 
                lvl: 'lvl16',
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