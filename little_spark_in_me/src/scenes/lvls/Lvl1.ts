import { GAME_WIDTH, GAME_HEIGHT } from '../../js/common';
import { LvlPrototype } from '../../objects/LvlPrototype'

export class Lvl1 extends LvlPrototype
{
    text: any; 
    platforms: any;
    player: any;
    kid: any;
    cursors: any;

    constructor ()
    {
        super('lvl1', true);
    }

    create ()
    {
        this.playerUsedSpark = false;
        
        this.text = this.add.text(this.makeScale(100), this.makeScale(100), 'Level 1', { fontSize: '32px', color: '#fff' });
        this.text.depth = 101

        this.constructTheSceene()

        this.platforms = this.physics.add.staticGroup()
        this.platforms.create(GAME_WIDTH/2, GAME_HEIGHT, 'ground_long').setScale(this.makeScale(1)).refreshBody();

        this.player = this.physics.add.sprite(this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'player').setScale(this.makeScale(1));
        this.makePlayer(this.player)

        this.physics.add.collider(this.player, this.platforms);
        this.cursors = this.input.keyboard!.createCursorKeys()

        this.kid  = this.physics.add.sprite(GAME_WIDTH - this.makeScale(100), GAME_HEIGHT - this.makeScale(100), 'kid').setScale(this.makeScale(1));
        this.makePlayer(this.kid);
        this.physics.add.collider(this.kid, this.platforms);

        this.physics.add.overlap(this.player, this.kid, () => {
            this.scene.start('lvl2', {
                usedSpark: this.playerUsedSpark,
                rest: false,
                wasOnWeak: false
            });
        }, undefined, this);
    }

    update() {
        this.createMovement(this.player, this.cursors)
    }
}