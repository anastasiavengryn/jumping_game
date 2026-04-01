export type PlatformDataT = {
    spriteFrame: string;
    position: { x: number; y: number };
    thorns?: ObstacleDataT[];
    building?: HouseDataT[];
};

export type ItemDataT = {
    spriteFrame: string;
    position: { x: number; y: number };
    points: number;
};
export type ObstacleDataT = {
    spriteFrame: string;
    position: { x: number; y: number };
    hearts: number;
    rotation?: number;
};
export type HouseDataT = {
    spriteFrame: string;
    position: { x: number; y: number };
    hearts: number;
    rotation?: number;
};
