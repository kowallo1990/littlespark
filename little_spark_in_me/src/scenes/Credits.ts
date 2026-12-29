import { GAME_WIDTH } from '../js/common';
import { addButton, addLabel } from '../objects/menuUi';
import { Scene } from 'phaser';

const CREDITS = [
    'Author: Łukasz Kowalski',
    'Dripping cave sound: Steve Stachowiak StratosFearStudios',
];

export class Credits extends Scene
{
    constructor ()
    {
        super('Credits');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#000');

        addLabel(this, GAME_WIDTH/2, 150, 'Credits', 70);
        CREDITS.forEach((text, index) => addLabel(this, GAME_WIDTH/2, 400 + index * 80, text));

        addButton(this, GAME_WIDTH/2, 870, 'Back to menu', () => this.scene.start('MainMenu'));
    }
}
