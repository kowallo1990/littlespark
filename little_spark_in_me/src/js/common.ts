// Fixed logical resolution. The canvas is scaled to the window by Phaser (Scale.FIT),
// so all positions, sizes and physics values are in this 1920x1080 space.
export const GAME_WIDTH = 1920;
export const GAME_HEIGHT = 1080;

export const textFade = (textObj:Phaser.GameObjects.Text, yPosition: number, text: string, time: number, context: any) => {
    setTimeout(() => {
        textObj = context.make.text({
            x: GAME_WIDTH/2,
            y: yPosition,
            text: text,
            origin: { x: 0.5, y: 0.5 },
            style:  {
                fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
                stroke: '#000000', strokeThickness: 4,
                align: 'center',
                wordWrap: { width: GAME_WIDTH - 200 }
            },
            alpha: 0,
        });

        context.tweens.add({
            targets: textObj,
            alpha: { from: 0, to: 1 },
            ease: 'Sine.InOut',
            duration: 2000,
            repeat: 0,
        });
    }, time)
}

