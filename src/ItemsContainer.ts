import { Container, Sprite, Application } from 'pixi.js';
import { PhysicsManager } from './phisics/PhisicsManager';
import { LEVEL_ITEMS } from './constants';
import { ItemContainer } from './ItemContainer';

export class ItemsContainer extends Container {
    islands: Sprite[];
    container: Container;

    constructor(app: Application, physicsManger: PhysicsManager) {
        super();

        for (let i = 0; i < LEVEL_ITEMS.length; i++) {
            const levelItemData = LEVEL_ITEMS[i];

            const item = new ItemContainer(app, physicsManger, levelItemData,);

            this.addChild(item);
        }
    }
}
