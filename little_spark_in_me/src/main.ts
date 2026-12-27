import { GAME_WIDTH, GAME_HEIGHT } from './js/common';
import { Boot } from './scenes/Boot';
import { Game as MainGame } from './scenes/Game';
import { GameOver } from './scenes/GameOver';
import { MainMenu } from './scenes/MainMenu';
import { Controls } from './scenes/Controls';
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
import { Lvl1 } from './scenes/lvls/Lvl1';
import { Lvl2 } from './scenes/lvls/Lvl2';
import { Lvl3 } from './scenes/lvls/Lvl3';
import { Lvl4 } from './scenes/lvls/Lvl4';
import { Lvl5 } from './scenes/lvls/Lvl5';
import { Lvl6 } from './scenes/lvls/Lvl6';
import { Lvl7 } from './scenes/lvls/Lvl7';
import { Lvl8 } from './scenes/lvls/Lvl8';
import { Lvl9 } from './scenes/lvls/Lvl9';
import { Lvl10 } from './scenes/lvls/Lvl10';
import { Lvl11 } from './scenes/lvls/Lvl11';
import { Lvl12 } from './scenes/lvls/Lvl12';
import { Lvl13 } from './scenes/lvls/Lvl13';
import { Lvl14 } from './scenes/lvls/Lvl14';
import { Lvl15 } from './scenes/lvls/Lvl15';
import { Lvl16 } from './scenes/lvls/Lvl16';
import { Lvl17 } from './scenes/lvls/Lvl17';
import { Lvl18 } from './scenes/lvls/Lvl18';
import { Lvl19 } from './scenes/lvls/Lvl19';
import { Lvl20 } from './scenes/lvls/Lvl20';
import { Lvl21 } from './scenes/lvls/Lvl21';
import { Lvl22 } from './scenes/lvls/Lvl22';
import { Lvl23 } from './scenes/lvls/Lvl23';
import { Lvl24 } from './scenes/lvls/Lvl24';
import { Lvl25 } from './scenes/lvls/Lvl25';
import { Lvl26 } from './scenes/lvls/Lvl26';
import { Lvl27 } from './scenes/lvls/Lvl27';
import { Lvl28 } from './scenes/lvls/Lvl28';
import { Lvl29 } from './scenes/lvls/Lvl29';
import { Lvl30 } from './scenes/lvls/Lvl30';
import { Lvl31 } from './scenes/lvls/Lvl31';
import { Lvl32 } from './scenes/lvls/Lvl32';
import { Lvl33 } from './scenes/lvls/Lvl33';
import { Lvl34 } from './scenes/lvls/Lvl34';
import { Lvl35 } from './scenes/lvls/Lvl35';
import { Lvl36 } from './scenes/lvls/Lvl36';
import { Lvl37 } from './scenes/lvls/Lvl37';
import { Lvl38 } from './scenes/lvls/Lvl38';
import { Lvl39 } from './scenes/lvls/Lvl39';
import { Lvl40 } from './scenes/lvls/Lvl40';
import { Lvl41 } from './scenes/lvls/Lvl41';
import { Lvl42 } from './scenes/lvls/Lvl42';
import { Lvl43 } from './scenes/lvls/Lvl43';
import { Lvl44 } from './scenes/lvls/Lvl44';
import { Lvl45 } from './scenes/lvls/Lvl45';
import { Lvl46 } from './scenes/lvls/Lvl46';
import { Lvl47 } from './scenes/lvls/Lvl47';
import { Lvl48 } from './scenes/lvls/Lvl48';
import { Lvl49 } from './scenes/lvls/Lvl49';
import { Lvl50 } from './scenes/lvls/Lvl50';

import { Game, Types } from "phaser";

const config: Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    parent: 'game-container',
    backgroundColor: 'black',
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
        Hurt,
        HurtEnemy,
        Weaker,
        Choice,
        Chance,
        LvlPrototype,
        BadEnding,
        GoodEnding,
        BestEnding,
        Lvl1,
        Lvl2,
        Lvl3,
        Lvl4,
        Lvl5,
        Lvl6,
        Lvl7,
        Lvl8,
        Lvl9,
        Lvl10,
        Lvl11,
        Lvl12,
        Lvl13,
        Lvl14,
        Lvl15,
        Lvl16,
        Lvl17,
        Lvl18,
        Lvl19,
        Lvl20,
        Lvl21,
        Lvl22,
        Lvl23,
        Lvl24,
        Lvl25,
        Lvl26,
        Lvl27,
        Lvl28,
        Lvl29,
        Lvl30,
        Lvl31,
        Lvl32,
        Lvl33,
        Lvl34,
        Lvl35,
        Lvl36,
        Lvl37,
        Lvl38,
        Lvl39,
        Lvl40,
        Lvl41,
        Lvl42,
        Lvl43,
        Lvl44,
        Lvl45,
        Lvl46,
        Lvl47,
        Lvl48,
        Lvl49,
        Lvl50,
    ]
};

export default new Game(config);
