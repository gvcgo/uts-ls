export * from "./EntityType"

import * as RealityKit from 'RealityKit';

export class SceneUnderstandingComponent{
    /**
     * @paramLabel entityType
     */
    constructor(entityType: RealityKit.SceneUnderstandingComponent.EntityType);
    constructor();
    entityType: RealityKit.SceneUnderstandingComponent.EntityType
}