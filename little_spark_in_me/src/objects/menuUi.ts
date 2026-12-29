import { GAME_WIDTH } from '../js/common';
import { Save } from '../js/saves';
import { GameObjects, Scene } from 'phaser';

const SLOT_WIDTH = 900;
const SLOT_HEIGHT = 130;
const SLOT_GAP = 30;
const FIRST_SLOT_Y = 330;

const textStyle = (fontSize: number) => ({
    fontFamily: 'Arial Black', fontSize, color: '#ffffff',
    stroke: '#000000', strokeThickness: 4,
    align: 'center'
});

export const addLabel = (scene: Scene, x: number, y: number, text: string, fontSize: number = 40) =>
    scene.add.text(x, y, text, textStyle(fontSize)).setOrigin(0.5);

export const addButton = (scene: Scene, x: number, y: number, text: string, onClick: () => void) => {
    const button = addLabel(scene, x, y, text).setInteractive({ useHandCursor: true });

    button.on('pointerover', () => button.setScale(1.1));
    button.on('pointerout', () => button.setScale(1));
    button.on('pointerdown', onClick);

    return button
}

const slotText = (save: Save | null, index: number) => {
    if (!save) return `Slot ${index + 1}: empty`

    const date = new Date(save.savedAt).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' });

    return `Slot ${index + 1}: Level ${save.level}\n${date}`
}

// One slot of the save / load screen, without onClick it is greyed out
export const addSlot = (scene: Scene, index: number, save: Save | null, onClick?: () => void): GameObjects.Container => {
    const box = scene.add.rectangle(0, 0, SLOT_WIDTH, SLOT_HEIGHT, 0x222222).setStrokeStyle(3, 0xffffff);
    const label = addLabel(scene, 0, 0, slotText(save, index), 34);
    const slot = scene.add.container(GAME_WIDTH/2, FIRST_SLOT_Y + index * (SLOT_HEIGHT + SLOT_GAP), [box, label]);

    if (onClick) {
        box.setInteractive({ useHandCursor: true });
        box.on('pointerover', () => box.setFillStyle(0x555555));
        box.on('pointerout', () => box.setFillStyle(0x222222));
        box.on('pointerdown', onClick);
    } else {
        slot.setAlpha(0.4);
    }

    return slot
}
