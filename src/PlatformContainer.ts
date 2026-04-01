import { Application, Container, Sprite, Assets } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { PlatformDataT } from './types';
import { Bodies, Body, Composite, Vector } from 'matter-js';
import { ObstacleContainer } from './ObstacleContainer';
import { HouseContainer } from './HouseContainer';
import { LabelsE } from './phisics/LabelsE';

export class PlatformContainer extends Container {
    readonly body: Body;

    constructor(
        app: Application,
        physicsManager: PhysicsManager,
        data: PlatformDataT,
    ) {
        super();
        const sprite = new Sprite(Assets.get(data.spriteFrame));
        sprite.anchor.set(0.5);
        sprite.scale.set(0.4);

        this.addChild(sprite);
        this.x = app.screen.width / 2 + data.position.x;
        this.y = app.screen.height + data.position.y;
        this.body = Bodies.rectangle(
            this.x,
            this.y,
            sprite.width,
            sprite.height,
            {
                label: LabelsE.PLATFORM,
                isStatic: true,
            },
        );
        Composite.add(physicsManager.engine.world, this.body);
        if (data.thorns) {
            for (let i = 0; i < data.thorns.length; i++) {
                const thornData = data.thorns[i];

                const obstacle = new ObstacleContainer(
                    app,
                    physicsManager,
                    thornData,
                );

                Body.setPosition(
                    obstacle.body,
                    Vector.create(
                        this.x + thornData.position.x,
                        this.y + thornData.position.y,
                    ),
                );

                this.addChild(obstacle);
            }
        }
        if (data.building) {
            for (let i = 0; i < data.building.length; i++) {
                const buildingData = data.building[i];

                const house = new HouseContainer(
                    app,
                    physicsManager,
                    buildingData,
                );

                Body.setPosition(
                    house.body,
                    Vector.create(
                        this.x + buildingData.position.x,
                        this.y + buildingData.position.y,
                    ),
                );

                this.addChild(house);
            }
        }
    }
}
