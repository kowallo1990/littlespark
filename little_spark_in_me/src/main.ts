import { GAME_WIDTH, GAME_HEIGHT } from './js/common';
import { Boot } from './scenes/Boot';
import { Game as MainGame } from './scenes/Game';
import { GameOver } from './scenes/GameOver';
import { MainMenu } from './scenes/MainMenu';
import { Controls } from './scenes/Controls';
import { Credits } from './scenes/Credits';
import { SaveGame } from './scenes/SaveGame';
import { LoadGame } from './scenes/LoadGame';
import { Preloader } from './scenes/Preloader';
import { Hurt } from './scenes/Hurt';
import { HurtEnemy } from './scenes/HurtEnemy';
import { LvlPrototype } from './objects/LvlPrototype'
import { Weaker } from './scenes/Weaker';
import { Choice } from './scenes/Choice';
import { BadEnding } from './scenes/BadEnding';
import { GoodEnding } from './scenes/GoodEnding';
import { BestEnding } from './scenes/BestEnding';
import { Chance } from './scenes/Chance';
import { LVLS } from './scenes/lvls';

import { Game, Types } from "phaser";

const config: Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    parent: 'game-container',
    transparent: true, // the page is black, the main menu shows its background there
    physics: {
        default: "arcade",
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [
        Boot,
        Preloader,
        MainMenu,
        MainGame,
        GameOver,
        Controls,
        Credits,
        SaveGame,
        LoadGame,
        Hurt,
        HurtEnemy,
        Weaker,
        Choice,
        Chance,
        BadEnding,
        GoodEnding,
        BestEnding,
        ...LVLS.map((config, index) => new LvlPrototype(index + 1, config)),
    ]
};

export default new Game(config);
