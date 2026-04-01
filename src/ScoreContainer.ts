import {
    Application,
    Assets,
    Container,
    Sprite,
    Text,
    TextStyle,
} from 'pixi.js';

const wordStyle = new TextStyle({
    fontFamily: 'Arial',
    fontWeight: 'bold',
    fontSize: 80,
    fill: '#06054f',
});

export class ScoreContainer extends Container {
    coinScore: Sprite;
    text: Text;

    constructor(app: Application) {
        super();

        const coinScore = new Sprite(Assets.get('coin'));
        coinScore.scale.set(0.2);
        coinScore.anchor.set(0.5);
        this.addChild(coinScore);

        let textScore = `SCORE: 0`;
        this.text = new Text({ text: textScore, style: wordStyle });
        this.text.anchor.set(0, 0.5);
        this.text.x = 80;

        coinScore.addChild(this.text);
    }
    public setScore(collectedPoints: number) {
        this.text.text = `SCORE: ${collectedPoints}`;
    }
}
