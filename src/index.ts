import {
    Application,
    Assets,
    Container,
    Graphics,
    Sprite,
    TilingSprite,
} from 'pixi.js';
import { SheepContainer } from './SheepContainer';
import { PhysicsManager } from './phisics/PhisicsManager';
import { GrassContainer } from './GrassContainer';
import { PlatformsContainer } from './PlatformsContainer';
import { Bodies, Body, Composite, Events, Vector } from 'matter-js';
import { ItemsContainer } from './ItemsContainer';
import { LabelsE } from './phisics/LabelsE';
import { ObstacleContainer } from './ObstacleContainer';
import { ScoreContainer } from './ScoreContainer';
import { PlatformContainer } from './PlatformContainer';
import { GameOverContainer } from './GameOverContainer';
import { HeartsContainer } from './HeartsContainer';
import { Viewport } from 'pixi-viewport';
import { VictoryContainer } from './VictoryContainer';
import { Tween, update } from '@tweenjs/tween.js';
import { GLOBAL_TWEEN_GROUP } from './constants';

(async () => {
    const app = new Application();

    await app.init({
        resizeTo: window,
        background: '#1099bb',
    });
    document.body.appendChild(app.canvas);

    const levelTopEdge = -1000;

    const viewport = new Viewport({
        screenWidth: window.innerWidth,
        screenHeight: window.innerHeight,
        worldWidth: window.innerWidth,
        worldHeight: window.innerHeight,
        events: app.renderer.events,
    });

    app.stage.addChild(viewport);

    viewport.clamp({
        left: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        top: levelTopEdge,
    });

    const physicsManager = new PhysicsManager(app);
    const left = Bodies.rectangle(0, app.screen.height / 2, 10, 5000, {
        isStatic: true,
    });
    Composite.add(physicsManager.engine.world, left);
    const right = Bodies.rectangle(
        app.screen.width,
        app.screen.height / 2,
        10,
        5000,
        {
            isStatic: true,
        },
    );
    Composite.add(physicsManager.engine.world, right);

    // Loading resources
    const resources = [
        ['background', 'assets/game/environment/background.png'],
        ['grass_1', 'assets/game/environment/grass_1.png'],
        ['grass_2', 'assets/game/environment/grass_2.png'],
        ['grass_3', 'assets/game/environment/grass_3.png'],
        ['flower_background', 'assets/game/environment/flower_background.png'],
        ['flower', 'assets/game/environment/flower.png'],
        ['worm', 'assets/game/environment/worm.png'],
        ['house', 'assets/game/environment/barn.png'],
        ['sheep', 'assets/game/characters/white_sheep.png'],
        ['hayPlatform', 'assets/game/platforms/hay.png'],
        ['islandPlatform', 'assets/game/platforms/island.png'],
        ['logPlatform', 'assets/game/platforms/log.png'],
        ['apple', 'assets/game/items/apple.png'],
        ['carrot', 'assets/game/items/carrot.png'],
        ['coin', 'assets/game/items/coin.png'],
        ['heart', 'assets/game/items/heart.png'],
        ['sun', 'assets/game/items/sun.png'],
        ['board', 'assets/game/obstacles/board.png'],
        ['bigThorns', 'assets/game/obstacles/big_thorns.png'],
        ['smallThorns', 'assets/game/obstacles/small_thorns.png'],
        ['button', 'assets/game/button.png'],
        ['youWin', 'assets/game/you.win.png'],
    ];

    for (const [key, path] of resources) {
        Assets.add({ alias: key, src: path });
        await Assets.load(key);
    }

    const backgroundContainer = new Container();
    viewport.addChild(backgroundContainer);

    const background = new TilingSprite(Assets.get('background'));
    background.anchor.set(0.5, 0);
    const resize = () => {
        background.x = app.screen.width / 2;
        background.y = levelTopEdge;

        background.height = 5000 + app.screen.height;

        const scale = app.screen.width / background.texture.width;
        background.scale.set(scale);
    };

    resize();
    backgroundContainer.addChild(background);

    const grassContainer = new GrassContainer(app, physicsManager);
    viewport.addChild(grassContainer);

    const platformsContainer = new PlatformsContainer(app, physicsManager);
    viewport.addChild(platformsContainer);

    const itemsContainer = new ItemsContainer(app, physicsManager);
    viewport.addChild(itemsContainer);

    const scoreContainer = new ScoreContainer(app);
    scoreContainer.position.x = 30;
    scoreContainer.position.y = 20;
    let collectedPoints = 0;
    scoreContainer.setScore(collectedPoints);
    app.stage.addChild(scoreContainer);

    const heartsContainer = new HeartsContainer(app);
    heartsContainer.position.x = 200;
    heartsContainer.position.y = 32;
    let collectedHearts = 3;
    heartsContainer.setHeart(collectedHearts);
    app.stage.addChild(heartsContainer);

    const gameOverContainer = new GameOverContainer();
    gameOverContainer.position.x = app.screen.width / 2;
    gameOverContainer.position.y = app.screen.height / 2;
    gameOverContainer.visible = false;
    app.stage.addChild(gameOverContainer);

    const victoryContainer = new VictoryContainer();
    victoryContainer.position.x = app.screen.width / 2;
    victoryContainer.position.y = app.screen.height / 2;
    victoryContainer.visible = false;
    app.stage.addChild(victoryContainer);

    const sheepContainer = new SheepContainer(app, physicsManager, []);
    Body.setPosition(
        sheepContainer.body,
        Vector.create(app.screen.width / 2, app.screen.height - 350),
    );
    viewport.addChild(sheepContainer);
    app.renderer.on('resize', resize);

    viewport.follow(sheepContainer);

    Events.on(physicsManager.engine, 'collisionStart', (event) => {
        const pairs = event.pairs;

        for (let i = 0; i < pairs.length; i++) {
            const pair = pairs[i];
            const bodyA = pair.bodyA;
            const bodyB = pair.bodyB;

            if (bodyA.label === LabelsE.SHEEP && bodyB.label === LabelsE.ITEM) {
                bodyB.plugin.pixiObject.onCollect();
                collectedPoints += bodyB.plugin.pixiObject.points;
                scoreContainer.setScore(collectedPoints);
            }

            if (bodyB.label === LabelsE.SHEEP && bodyA.label === LabelsE.ITEM) {
                bodyA.plugin.pixiObject.onCollect();
                collectedPoints += bodyA.plugin.pixiObject.points;
                scoreContainer.setScore(collectedPoints);
            }
        }
    });

    Events.on(physicsManager.engine, 'collisionStart', (event) => {
        const pairs = event.pairs;

        for (let i = 0; i < pairs.length; i++) {
            const pair = pairs[i];
            const bodyA = pair.bodyA;
            const bodyB = pair.bodyB;

            if (
                bodyA.label === LabelsE.SHEEP &&
                bodyB.label === LabelsE.OBSTACLE
            ) {
                collectedHearts += bodyB.plugin.pixiObject.hearts;
                heartsContainer.setHeart(collectedHearts);
            }

            if (
                bodyB.label === LabelsE.SHEEP &&
                bodyA.label === LabelsE.OBSTACLE
            ) {
                collectedHearts += bodyA.plugin.pixiObject.hearts;
                heartsContainer.setHeart(collectedHearts);
            }
            if (
                bodyA.label === LabelsE.SHEEP &&
                bodyB.label === LabelsE.HOUSE
            ) {
                victoryContainer.visible = true;
                sheepContainer.onGameOver();
            }

            if (
                bodyB.label === LabelsE.SHEEP &&
                bodyA.label === LabelsE.HOUSE
            ) {
                victoryContainer.visible = true;
                victoryContainer.show();
                sheepContainer.onGameOver();
            }
        }
        if (collectedHearts === 0) {
            gameOverContainer.visible = true;
            gameOverContainer.showButton();
            sheepContainer.onGameOver();
        }
    });

    const drawPhysicsDebug = false;
    const physicsDebugGraphics = new Graphics();
    viewport.addChild(physicsDebugGraphics);
    app.ticker.add(() => {
        GLOBAL_TWEEN_GROUP.update();
        if (drawPhysicsDebug) {
            physicsDebugGraphics.clear();

            const bodies = Composite.allBodies(physicsManager.engine.world);
            for (const b of bodies) {
                physicsDebugGraphics.setStrokeStyle({
                    width: 1,
                    color: b.isSensor ? 0x0000ff : 0xff0000,
                    alpha: 0.7,
                });
                for (const part of b.parts) {
                    if (part === b && b.parts.length > 1) continue;
                    const verts = part.vertices;
                    physicsDebugGraphics.moveTo(verts[0].x, verts[0].y);
                    for (let i = 1; i < verts.length; i++)
                        physicsDebugGraphics.lineTo(verts[i].x, verts[i].y);
                    physicsDebugGraphics.lineTo(verts[0].x, verts[0].y);
                }

                physicsDebugGraphics.stroke();
            }
        }
    });
})();
