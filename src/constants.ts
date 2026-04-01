import { Group } from '@tweenjs/tween.js';
import { HouseDataT, ItemDataT, PlatformDataT } from './types';

export const LEVEL_PLATFORMS: PlatformDataT[] = [
    {
        spriteFrame: 'assets/game/platforms/hay.png',
        position: { x: 100, y: -300 },
    },
    {
        spriteFrame: 'assets/game/platforms/island.png',
        position: { x: 0, y: -500 },
    },
    {
        spriteFrame: 'assets/game/platforms/log.png',
        position: { x: -100, y: -700 },
    },
    {
        spriteFrame: 'assets/game/obstacles/board.png',
        position: { x: 130, y: -650 },
        thorns: [
            {
                spriteFrame: 'assets/game/obstacles/big_thorns.png',
                position: { x: 0, y: -30 },
                hearts: -1,
                rotation: 0,
            },
            {
                spriteFrame: 'assets/game/obstacles/small_thorns.png',
                position: { x: 0, y: 23 },
                hearts: -1,
                rotation: Math.PI,
            },
        ],
    },
    {
        spriteFrame: 'assets/game/platforms/hay.png',
        position: { x: 50, y: -900 },
    },
    {
        spriteFrame: 'assets/game/platforms/island.png',
        position: { x: -100, y: -1050 },
    },
    {
        spriteFrame: 'assets/game/platforms/log.png',
        position: { x: 120, y: -1230 },
    },
    {
        spriteFrame: 'assets/game/obstacles/board.png',
        position: { x: -50, y: -1550 },
        thorns: [
            {
                spriteFrame: 'assets/game/obstacles/big_thorns.png',
                position: { x: 0, y: -30 },
                hearts: -1,
                rotation: 0,
            },
            {
                spriteFrame: 'assets/game/obstacles/small_thorns.png',
                position: { x: 0, y: 23 },
                hearts: -1,
                rotation: Math.PI,
            },
        ],
    },
    {
        spriteFrame: 'assets/game/platforms/hay.png',
        position: { x: -10, y: -1400 },
    },

    {
        spriteFrame: 'assets/game/platforms/island.png',
        position: { x: 125, y: -1600 },
        building: [
            {
                spriteFrame: 'assets/game/environment/barn.png',
                position: { x: 0, y: -53 },
                hearts: 0,
                rotation: 0,
            },
        ],
        thorns: [
            {
                spriteFrame: 'assets/game/obstacles/small_thorns.png',
                position: { x: 0, y: 17 },
                hearts: -1,
                rotation: Math.PI,
            },
        ],
    },
];

export const LEVEL_ITEMS: ItemDataT[] = [
    {
        spriteFrame: 'assets/game/items/apple.png',
        position: { x: 100, y: -333 },
        points: 1,
    },
    {
        spriteFrame: 'assets/game/items/carrot.png',
        position: { x: 0, y: -531 },
        points: 2,
    },
    {
        spriteFrame: 'assets/game/items/coin.png',
        position: { x: -110, y: -722 },
        points: 5,
    },

    {
        spriteFrame: 'assets/game/items/sun.png',
        position: { x: -100, y: -1083 },
        points: 4,
    },
    {
        spriteFrame: 'assets/game/items/apple.png',
        position: { x: 100, y: -1255 },
        points: 1,
    },
    {
        spriteFrame: 'assets/game/items/carrot.png',
        position: { x: 50, y: -933 },
        points: 2,
    },
];

export const GLOBAL_TWEEN_GROUP = new Group();
