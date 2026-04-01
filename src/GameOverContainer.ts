import { Container, Sprite, Text, Assets, TextStyle } from 'pixi.js';
import { Tween } from '@tweenjs/tween.js';
import { GLOBAL_TWEEN_GROUP } from './constants';

const wordStyle = new TextStyle({
    fontFamily: 'Arial',
    fontSize: 80,
    fill: '#020202',
});

export class GameOverContainer extends Container {
    // buttonRestart: Sprite;

    constructor() {
        super();

        const button = new Sprite(Assets.get('button'));
        button.scale.set(0.4);
        button.anchor.set(0.5);
        this.alpha = 0;
        this.addChild(button);

        const endWord = 'GAME OVER';
        const text = new Text({ text: endWord, style: wordStyle });
        text.anchor.set(0.5);
        text.y = -10;
        button.addChild(text);
    }
    public showButton() {
        new Tween(this, GLOBAL_TWEEN_GROUP).to({ alpha: 1 }, 2000).start();
    }
}
