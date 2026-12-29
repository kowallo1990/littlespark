import { GAME_WIDTH } from '../js/common';
import { getSlots } from '../js/saves';
import { addButton, addLabel, addSlot } from '../objects/menuUi';
import { Scene } from 'phaser';

export class LoadGame extends Scene
{
    constructor ()
    {
        super('LoadGame');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#000');

        addLabel(this, GAME_WIDTH/2, 150, 'Load Game', 70);

        getSlots().forEach((save, index) => {
            addSlot(this, index, save, save ? () => this.scene.start(`lvl${save.level}`, save.state) : undefined);
        });

        addButton(this, GAME_WIDTH/2, 870, 'Main menu', () => this.scene.start('MainMenu'));
    }
}
