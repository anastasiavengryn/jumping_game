import { Application, Container, Sprite, Assets } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { HouseDataT, PlatformDataT } from './types';
import { Bodies, Body, Composite } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';

export class HouseContainer extends Container {
    readonly body: Body;
    protected physicsManager: PhysicsManager;
    hearts: number;
    constructor(
        app: Application,
        physicsManager: PhysicsManager,
        data: HouseDataT,
    ) {
        super();

        this.physicsManager = physicsManager;
        const house = new Sprite(Assets.get(data.spriteFrame));
        house.anchor.set(0.5);
        house.scale.set(0.4);
        house.rotation = data.rotation;

        this.addChild(house);
        this.x = data.position.x;
        this.y = data.position.y;
        this.hearts = data.hearts;

        this.body = Bodies.rectangle(
            this.x,
            this.y,
            house.width,
            house.height,
            {
                isStatic: true,
                isSensor: true,
                label: LabelsE.HOUSE,
                plugin: {
                    pixiObject: this,
                },
            },
        );

// if (collectedHearts === 0) {
            //victoryContainer.visible = true;
            //sheepContainer.onGameOver();
        //}


        Composite.add(physicsManager.engine.world, this.body);
    }
}
