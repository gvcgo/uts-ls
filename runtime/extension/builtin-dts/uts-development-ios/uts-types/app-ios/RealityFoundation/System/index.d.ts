import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export interface System{
    /**
     * @paramLabel scene
     */
    constructor<System>(scene: RealityKit.Scene);
    /**
     * @paramLabel context
     */
    update<System>(context: RealityFoundation.SceneUpdateContext): void;
    /**
     * @paramLabel context
     */
    update<System>(context: RealityFoundation.SceneUpdateContext): void;
}

export namespace System{
    export var dependencies: RealityFoundation.SystemDependency[]
    export function registerSystem<System>(): void;
    export var dependencies: RealityFoundation.SystemDependency[]
}