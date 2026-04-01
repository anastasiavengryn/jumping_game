import { Engine, Runner } from 'matter-js';
import { Application } from 'pixi.js';

export class PhysicsManager {
    readonly engine: Engine;

    constructor(app: Application) {
        this.engine = Engine.create();
        this.engine.gravity.x = 0;
        this.engine.gravity.y = 1;
        let runner = Runner.create();
        Runner.run(runner, this.engine);
    }
}
