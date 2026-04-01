import { Easing, Tween } from '@tweenjs/tween.js';
import { Container, Sprite, Text, Assets, TextStyle } from 'pixi.js';
import { GLOBAL_TWEEN_GROUP } from './constants';

export class VictoryContainer extends Container {
    constructor() {
        super();

        const button = new Sprite(Assets.get('youWin'));
        button.scale.set(0.4);
        button.anchor.set(0.5);
        this.addChild(button);
        this.scale.set(0);
    }

    public show() {
        new Tween(this.scale, GLOBAL_TWEEN_GROUP)
            .to({ x: 1, y: 1 }, 500)
            .easing(Easing.Back.Out)
            .start();
    }
}
