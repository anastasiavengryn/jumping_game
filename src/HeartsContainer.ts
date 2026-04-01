import { Assets, Container, Sprite, Application } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { Bodies, Body, Composite } from 'matter-js';

export class HeartsContainer extends Container {
    hearts: Sprite[];
    readonly body: Body;
    static height: any;
    constructor(app: Application) {
        super();

        this.hearts = [];

        const heartsBox = [
            {
                heart: 'assets/game/items/heart.png',
                position: { x: 160, y: 0 },
            },
            {
                heart: 'assets/game/items/heart.png',
                position: { x: 130, y: 0 },
            },
            {
                heart: 'assets/game/items/heart.png',
                position: { x: 100, y: 0 },
            },
        ];

        let totalHeartsWidth = 0;

        for (let i = 0; i < heartsBox.length; i++) {
            const heart = new Sprite(Assets.get(heartsBox[i].heart));
            heart.scale.set(0.2);
            heart.anchor.set(0.5, 1);
            heart.x = heartsBox[i].position.x;
            heart.y = heartsBox[i].position.y;
            this.addChild(heart);
            this.hearts.push(heart);
            totalHeartsWidth += heart.width;
        }
    }
    public setHeart(collectedHearts: number) {
        for (let i = 0; i < this.hearts.length; i++) {
            const heart = this.hearts[i];
            heart.visible = i < collectedHearts;
        }
    }
}
