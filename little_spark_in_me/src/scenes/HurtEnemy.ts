import { Scene } from 'phaser';
import { GAME_WIDTH, textFade } from '../js/common';

export class HurtEnemy extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    msg_text_1 : Phaser.GameObjects.Text;
    msg_text_2 : Phaser.GameObjects.Text;
    continue : Phaser.GameObjects.Text;
    level: string;
    playerUsedSpark: boolean;
    playerSparkCount: number;
    playerMadeRest: boolean;
    playerWasOnWeak: boolean;
    constructor ()
    {
        super('HurtEnemy');
    }

    init (data: any)
    {
        this.level = data.lvl;
        this.playerUsedSpark = data.usedSpark ? data.usedSpark :  false;
        this.playerSparkCount = data.sparkCount ?? 0;
        this.playerMadeRest = data.rest ? data.rest : false;
        this.playerWasOnWeak = data.wasOnWeak ? data.wasOnWeak : false
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor('#000')

        textFade(this.msg_text_1, 100, 'You are not the only one who live in the dark', 0, this)
        textFade(this.msg_text_2, 180, 'You should be more carefull', 2000, this)

        setTimeout(() => {
            this.continue = this.make.text({
                x: GAME_WIDTH/2,
                y: 700,
                text: 'Continue',
                origin: { x: 0.5, y: 0.5 },
                style:  {
                    fontFamily: 'Arial Black', fontSize: 70, color: '#ffffff',
                    stroke: '#000000', strokeThickness: 4,
                    align: 'left'
                },
                alpha: 0,
            });

            this.tweens.add({
                targets: this.continue,
                alpha: { from: 0, to: 1 },
                ease: 'Sine.InOut',
                duration: 2000,
                repeat: 0,
            });

            
            this.continue.setInteractive()

            this.continue.on(
                "pointerover",
                () => {
                    this.continue.scaleX = 1.1
                    this.continue.scaleY = 1.1
                }
            );

            this.continue.on(
                "pointerout",
                () => {
                    this.continue.scaleX = 1
                    this.continue.scaleY = 1
                }
            );

            this.continue.once('pointerdown', () => {

                this.scene.start(this.level, {
                    usedSpark: this.playerUsedSpark,
                    sparkCount: this.playerSparkCount,
                    rest: this.playerMadeRest,
                    wasOnWeak: this.playerWasOnWeak
                });
    
            });
        }, 4000)
    }
}
