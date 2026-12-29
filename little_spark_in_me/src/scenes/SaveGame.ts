import { GAME_WIDTH, GAME_HEIGHT } from '../js/common';
import { getSlots, saveToSlot } from '../js/saves';
import { LvlState } from '../objects/LvlConfig';
import { addButton, addLabel, addSlot } from '../objects/menuUi';
import { GameObjects, Scene } from 'phaser';

// Opened over a paused (sleeping) level
export class SaveGame extends Scene
{
    level: number;
    state: LvlState;
    slots: GameObjects.Container[];
    message: GameObjects.Text;
    dialog: GameObjects.Container | null;

    constructor ()
    {
        super('SaveGame');
    }

    init (data: { level: number, state: LvlState })
    {
        this.level = data.level;
        this.state = data.state;
        this.slots = [];
        this.dialog = null;
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#000');

        addLabel(this, GAME_WIDTH/2, 150, 'Save Game', 70);
        this.message = addLabel(this, GAME_WIDTH/2, 780, '', 30);
        this.showSlots();

        addButton(this, GAME_WIDTH/2, 870, 'Back to game', () => this.backToGame());

        addButton(this, GAME_WIDTH/2, 940, 'Main menu', () => {
            this.scene.stop(this.levelKey);
            this.scene.start('MainMenu');
        });

        this.input.keyboard!.on('keydown-ESC', (event: KeyboardEvent) => {
            if (event.repeat) return

            event.stopPropagation(); // the level must not get the same press
            if (this.dialog) this.closeDialog();
            else this.backToGame();
        });
    }

    private backToGame() {
        this.scene.wake(this.levelKey);
        this.scene.stop();
    }

    private closeDialog() {
        this.dialog?.destroy();
        this.dialog = null;
    }

    private get levelKey() {
        return `lvl${this.level}`
    }

    private showSlots() {
        this.slots.forEach(slot => slot.destroy());
        this.slots = getSlots().map((save, index) => addSlot(this, index, save, () => {
            if (save) this.confirmOverwrite(index);
            else this.save(index);
        }));
    }

    private save(index: number) {
        const saved = saveToSlot(index, this.level, this.state);

        this.message.setText(saved ? 'Game saved' : 'The game could not be saved');
        this.showSlots();
    }

    private confirmOverwrite(index: number) {
        const x = GAME_WIDTH/2;
        const y = GAME_HEIGHT/2;

        this.dialog = this.add.container(0, 0, [
            // Interactive, so it blocks everything under the dialog
            this.add.rectangle(x, y, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.8).setInteractive(),
            this.add.rectangle(x, y, 1000, 320, 0x222222).setStrokeStyle(3, 0xffffff),
            addLabel(this, x, y - 60, `Are you sure you want to overwrite slot ${index + 1}?`, 34),
            addButton(this, x - 200, y + 70, 'Overwrite', () => {
                this.closeDialog();
                this.save(index);
            }),
            addButton(this, x + 200, y + 70, 'Cancel', () => this.closeDialog()),
        ]);
    }
}
