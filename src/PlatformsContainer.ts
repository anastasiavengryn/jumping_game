import { Container, Sprite, Application } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { LEVEL_PLATFORMS } from './constants';
import { PlatformContainer } from './PlatformContainer';

export class PlatformsContainer extends Container {
    islands: Sprite[];
    container: Container;

    constructor(app: Application, physicsManger: PhysicsManager) {
        super();

        for (let i = 0; i < LEVEL_PLATFORMS.length; i++) {
            const levelPlatformData = LEVEL_PLATFORMS[i];

            const platform = new PlatformContainer(
                app,
                physicsManger,
                levelPlatformData,
            );

            this.addChild(platform);
        }
    }
}
