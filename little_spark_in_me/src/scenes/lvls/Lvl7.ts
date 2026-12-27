import { GAME_WIDTH, GAME_HEIGHT } from '../../js/common';
import { LvlPrototype } from '../../objects/LvlPrototype'

export class Lvl7 extends LvlPrototype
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
        super('lvl7', true);
    }

    create ()
    {
        this.text = this.add.text(this.makeScale(100), this.makeScale(100), 'Level 7', { fontSize: '32px', color: '#fff' });
        this.text.depth = 101
        
        this.constructTheSceene()

        this.platforms = this.physics.add.staticGroup()
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(450), GAME_HEIGHT - this.makeScale(120), 'ground_short').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(650), GAME_HEIGHT - this.makeScale(220), 'ground_short').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(850), GAME_HEIGHT - this.makeScale(320), 'ground_short').setScale(this.makeScale(1)).refreshBody();
        this.platforms.create(this.makeScale(1450), GAME_HEIGHT - this.makeScale(420), 'ground_short').setScale(this.makeScale(1)).refreshBody();

        this.player = this.physics.add.sprite(this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'player').setScale(this.makeScale(1));
        this.makePlayer(this.player)

        this.physics.add.collider(this.player, this.platforms);
        this.cursors = this.input.keyboard!.createCursorKeys()

        this.kid  = this.physics.add.sprite(this.makeScale(1450), GAME_HEIGHT - this.makeScale(460), 'kid').setScale(this.makeScale(1));
        this.makePlayer(this.kid);
        this.physics.add.collider(this.kid, this.platforms);

        this.physics.add.overlap(this.player, this.kid, () => {
            this.scene.start('lvl8', {
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest
            });
        }, undefined, this);

        // spikes
        this.spikes = this.physics.add.staticGroup()
        this.spikes.create(GAME_WIDTH/2 - this.makeScale(300), GAME_HEIGHT - this.makeScale(50), 'spikes').setScale(this.makeScale(1)).refreshBody();
        this.spikes.create(this.makeScale(850), GAME_HEIGHT - this.makeScale(340), 'spikes').setScale(this.makeScale(1)).refreshBody();

        this.physics.add.overlap(this.player, this.spikes, () => {
            this.scene.start('Hurt', { 
                lvl: 'lvl7',
                usedSpark: this.playerUsedSpark,
                rest: this.playerMadeRest
             });
        }, undefined, this);
    }

    update() {
        this.createMovement(this.player, this.cursors)
    }
}