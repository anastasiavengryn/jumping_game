import { Assets, Container, Sprite, Application } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { Bodies, Body, Composite, Vector, Events } from 'matter-js';
import { LabelsE } from './phisics/LabelsE';
import { getBodyByLabel } from './utils';

export class SheepContainer extends Container {
    readonly body: Body;
    private islands: Sprite[];
    private score: number = 0;
    private pressedKeys: Set<string> = new Set();
    private jumpCount: number = 0;
    private maxJumps: number = 2;

    protected onKeyDown: (keypress: KeyboardEvent) => undefined;
    protected onKeyPress: (keypress: KeyboardEvent) => undefined;

    constructor(
        app: Application,
        physicsManager: PhysicsManager,
        items: Sprite[],
    ) {
        super();

        const sheep = new Sprite(Assets.get('sheep'));
        sheep.anchor.set(0.5);
        sheep.scale.set(0.4);
        this.addChild(sheep);
        this.body = Bodies.circle(0, 0, 25, {
            label: LabelsE.SHEEP,
            friction: 0,
            inertia: Infinity,
        });
        Composite.add(physicsManager.engine.world, this.body);

        app.ticker.add(this.update, this);

        this.onKeyDown = (keypress: KeyboardEvent) => {
            this.pressedKeys.add(keypress.key);

            if (keypress.key === 'ArrowUp') {
                if (keypress.repeat) {
                    return;
                }
                if (this.jumpCount < this.maxJumps) {
                    Body.applyForce(
                        this.body,
                        this.body.position,
                        Vector.create(0, -0.03 * this.body.mass),
                    );

                    this.jumpCount++;
                }
            }
        };

        window.addEventListener('keydown', this.onKeyDown);

        this.onKeyPress = (keypress: KeyboardEvent) => {
            this.pressedKeys.delete(keypress.key);

            if (!this.pressedKeys.size) {
                Body.setVelocity(
                    this.body,
                    Vector.create(0, this.body.velocity.y),
                );
            }
        };
        window.addEventListener('keyup', this.onKeyPress);

        Events.on(physicsManager.engine, 'collisionStart', (event) => {
            for (const pair of event.pairs) {
                const { bodyA, bodyB } = pair;

                const sheepBody = getBodyByLabel([bodyA, bodyB], LabelsE.SHEEP);

                const groundBody = getBodyByLabel(
                    [bodyA, bodyB],
                    LabelsE.GROUND,
                );

                const platformBody = getBodyByLabel(
                    [bodyA, bodyB],
                    LabelsE.PLATFORM,
                );
                const obstacleBody = getBodyByLabel(
                    [bodyA, bodyB],
                    LabelsE.OBSTACLE,
                );

                const actualGroundBody =
                    groundBody || platformBody || obstacleBody;

                if (
                    sheepBody &&
                    actualGroundBody &&
                    sheepBody.position.y < actualGroundBody.position.y
                ) {
                    this.jumpCount = 0;
                }
            }
        });
    }
    public onGameOver() {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyPress);
        this.pressedKeys.clear();
        this.visible = false;
    }

    protected update() {
        this.position.set(this.body.position.x, this.body.position.y);

        for (const pressedKey of this.pressedKeys) {
            switch (pressedKey) {
                case 'ArrowLeft':
                    {
                        Body.applyForce(
                            this.body,
                            this.body.position,
                            Vector.create(-0.001 * this.body.mass, 0),
                        );
                    }

                    break;
                case 'ArrowRight': {
                    Body.applyForce(
                        this.body,
                        this.body.position,
                        Vector.create(0.001 * this.body.mass, 0),
                    );

                    break;
                }

                default:
                    break;
            }
        }
    }
}
