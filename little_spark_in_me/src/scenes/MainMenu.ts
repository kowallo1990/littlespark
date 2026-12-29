import { GAME_WIDTH, GAME_HEIGHT } from '../js/common';
import { hasSaves } from '../js/saves';
import { addButton } from '../objects/menuUi';
import { Scene, Scenes, GameObjects } from 'phaser';

export class MainMenu extends Scene
{
    new: Phaser.GameObjects.Text;
    controls: Phaser.GameObjects.Text;
    title: GameObjects.Text;

    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        // The background is in style.css: the canvas is always 16:9, the page fills the whole window
        const page = document.getElementById('app')!;
        page.classList.add('menu');
        this.events.once(Scenes.Events.SHUTDOWN, () => page.classList.remove('menu'));

        this.new = this.make.text({
            x: GAME_WIDTH/2,
            y: GAME_HEIGHT/2,
            text: 'New Game',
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

            this.scene.start('Game');

        });

        const canLoad = hasSaves();

        if (canLoad) {
            addButton(this, GAME_WIDTH/2, GAME_HEIGHT/2+60, 'Load Game', () => this.scene.start('LoadGame'));
        }

        this.controls = this.make.text({
            x: GAME_WIDTH/2,
            y: GAME_HEIGHT/2 + (canLoad ? 120 : 60),
            text: 'Controls',
            origin: { x: 0.5, y: 0.5 },
            style:  {
                fontFamily: 'Arial Black', fontSize: 40, color: '#ffffff',
                stroke: '#000000', strokeThickness: 4,
                align: 'left'
            },
        });

        this.controls.setInteractive()

        this.controls.on(
            "pointerover",
            () => {
                this.controls.scaleX = 1.1
                this.controls.scaleY = 1.1
            }
        );

        this.controls.on(
            "pointerout",
            () => {
                this.controls.scaleX = 1
                this.controls.scaleY = 1
            }
          );

        this.controls.once('pointerdown', () => {

            this.scene.start('Controls');

        });

        addButton(this, GAME_WIDTH/2, this.controls.y + 60, 'Credits', () => this.scene.start('Credits'));
    }
}
