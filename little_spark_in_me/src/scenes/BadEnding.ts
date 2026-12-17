import { Scene } from 'phaser';
import { GAME_WIDTH, textFade } from '../js/common';

export class BadEnding extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    msg_text_1 : Phaser.GameObjects.Text;
    msg_text_2 : Phaser.GameObjects.Text;
    rest : Phaser.GameObjects.Text;
    level: string;
    playerUsedSpark: boolean;
    playerMadeRest: boolean;
    playerWasOnWeak: boolean;

    constructor ()
    {
        super('BadEnding');
    }

    init (data: any)
    {
        this.level = data.lvl;
        this.playerUsedSpark = data.usedSpark ? data.usedSpark :  false;
        this.playerMadeRest = data.rest ? data.rest : false;
        this.playerWasOnWeak = data.wasOnWeak ? data.wasOnWeak : false
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor('#000')

        textFade(this.msg_text_1, 100, 'You found the last child cold and lifeless', 0, this)
        textFade(this.msg_text_2, 180, 'You spent too much time resting', 2000, this)
        textFade(this.msg_text_2, 260, 'These are the consequences of your choices', 4000, this)

        setTimeout(() => {
            this.rest = this.make.text({
                x: GAME_WIDTH/2,
                y: 700,
                text: 'Main menu',
                origin: { x: 0.5, y: 0.5 },
                style:  {
                    fontFamily: 'Arial Black', fontSize: 70, color: '#ffffff',
                    stroke: '#000000', strokeThickness: 4,
                    align: 'left'
                },
                alpha: 0,
            });

            this.tweens.add({
                targets: this.rest,
                alpha: { from: 0, to: 1 },
                ease: 'Sine.InOut',
                duration: 2000,
                repeat: 0,
            });

            
            this.rest.setInteractive()

            this.rest.on(
                "pointerover",
                () => {
                    this.rest.scaleX = 1.1
                    this.rest.scaleY = 1.1
                }
            );

            this.rest.on(
                "pointerout",
                () => {
                    this.rest.scaleX = 1
                    this.rest.scaleY = 1
                }
            );

            this.rest.once('pointerdown', () => {

                this.scene.start('MainMenu');
    
            });

            
        }, 6000)
    }
}
