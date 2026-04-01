import { Application, Container, Sprite, Assets } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { ItemDataT } from './types';
import { Bodies, Body, Composite } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';

export class ItemContainer extends Container {
    readonly body: Body;
    public points: number;
    public data: ItemDataT;
    protected physicsManager: PhysicsManager;

    constructor(
        app: Application,
        physicsManager: PhysicsManager,
        data: ItemDataT,
    ) {
        super();

        this.physicsManager = physicsManager;

        const sprite = new Sprite(Assets.get(data.spriteFrame));
        sprite.anchor.set(0.5);
        sprite.scale.set(0.3);
        this.points = data.points;
        this.addChild(sprite);
        this.x = app.screen.width / 2 + data.position.x;
        this.y = app.screen.height + data.position.y;
        this.body = Bodies.circle(this.x, this.y, 10, {
            isStatic: true,
            isSensor: true,
            label: LabelsE.ITEM,
            plugin: {
                pixiObject: this,
            },
        });
        Composite.add(physicsManager.engine.world, this.body);
    }

    public onCollect() {
        this.visible = false;

        Composite.remove(this.physicsManager.engine.world, this.body);
    }
}
