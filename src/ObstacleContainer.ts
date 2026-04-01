import { Application, Container, Sprite, Assets } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { ObstacleDataT, PlatformDataT } from './types';
import { Bodies, Body, Composite } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';
import { ScoreContainer } from './ScoreContainer';

export class ObstacleContainer extends Container {
    readonly body: Body;
    protected physicsManager: PhysicsManager;
    hearts: number;

    constructor(
        app: Application,
        physicsManager: PhysicsManager,
        data: ObstacleDataT,
    ) {
        super();

        this.physicsManager = physicsManager;
        const obstacle = new Sprite(Assets.get(data.spriteFrame));
        obstacle.anchor.set(0.5);
        obstacle.scale.set(0.4);
        obstacle.rotation = data.rotation;

        this.addChild(obstacle);
        this.x = data.position.x;
        this.y = data.position.y;
        this.hearts = data.hearts;
        this.body = Bodies.rectangle(
            this.x,
            this.y,
            obstacle.width,
            obstacle.height,
            {
                isStatic: true,
                label: LabelsE.OBSTACLE,
                plugin: {
                    pixiObject: this,
                },
            },
        );

        Composite.add(physicsManager.engine.world, this.body);
    }
}
