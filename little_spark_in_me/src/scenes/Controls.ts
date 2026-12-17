import { GAME_WIDTH, GAME_HEIGHT } from '../js/common';
import { Scene, GameObjects } from 'phaser';

export class Controls extends Scene
{
    background: GameObjects.Image;
    new: Phaser.GameObjects.Text;
    title: GameObjects.Text;

    constructor ()
    {
        super('Controls');
    }

    create ()
    {
        this.background = this.make.image({
            x: GAME_WIDTH/2,
            y: GAME_HEIGHT/2-100,
            key: 'instruction',
            scale : {
                x: 1,
                y: 1
            },
        });

        this.new = this.make.text({
            x: GAME_WIDTH/2,
            y: GAME_HEIGHT/2 + 100,
            text: 'Main menu',
            origin: { x: 0.5, y: 0.5 },
            style:  {
                fontFamily: 'Arial Black', fontSize: 40, color: '#ffffff',
                stroke: '#000000', strokeThickness: 4,
                align: 'left'
            },
        });

        this.new.setInteractive()

        this.new.on(
            "pointerover",
            () => {
                this.new.scaleX = 1.1
                this.new.scaleY = 1.1
            }
        );

        this.new.on(
            "pointerout",
            () => {
                this.new.scaleX = 1
                this.new.scaleY = 1
            }
          );

        this.new.once('pointerdown', () => {

            this.scene.start('MainMenu');

        });
    }
}
