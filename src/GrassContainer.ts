import { Assets, Container, Sprite, Application } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { Bodies, Body, Composite } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';

export class GrassContainer extends Container {
    grass: Sprite;
    readonly body: Body;
    static height: any;
    constructor(app: Application, physicsManager: PhysicsManager) {
        super();

        const grassBox = [
            { grass: 'assets/game/environment/grass_1.png' },
            { grass: 'assets/game/environment/grass_2.png' },
            { grass: 'assets/game/environment/grass_3.png' },
        ];
        let totalGrassWidth = 0;

        for (let i = 0; i < grassBox.length; i++) {
            const grass = new Sprite(Assets.get(grassBox[i].grass));
            grass.anchor.set(0, 1);
            grass.x = totalGrassWidth;
            this.addChild(grass);
            totalGrassWidth += grass.width;
        }
        this.pivot.x = totalGrassWidth / 2;

        this.x = app.screen.width / 2;
        this.y = app.screen.height;

        this.body = Bodies.rectangle(
            this.x,
            this.y - this.height / 2,
            this.width,
            this.height,
            {
                label: LabelsE.GROUND,
                isStatic: true,
            },
        );
        const organismsBox = [
            {
                organism: 'assets/game/environment/flower_background.png',
                position: { x: 160, y: -this.height },
            },
            {
                organism: 'assets/game/environment/flower.png',
                position: { x: 360, y: -this.height },
            },
            {
                organism: 'assets/game/environment/worm.png',
                position: { x: 70, y: -this.height + 110 },
            },
        ];

        let totalOrganismsWidth = 0;

        const y = this.height;

        for (let i = 0; i < organismsBox.length; i++) {
            const organism = new Sprite(Assets.get(organismsBox[i].organism));
            organism.anchor.set(0.5, 1);
            organism.x = organismsBox[i].position.x;
            organism.y = organismsBox[i].position.y;
            this.addChild(organism);
            totalOrganismsWidth += organism.width;
        }

        Composite.add(physicsManager.engine.world, this.body);
    }
}
