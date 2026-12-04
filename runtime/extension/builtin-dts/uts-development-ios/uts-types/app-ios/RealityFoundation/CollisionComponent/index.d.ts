export * from "./Mode"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class CollisionComponent{
    shapes: RealityKit.ShapeResource[]
    mode: RealityKit.CollisionComponent.Mode
    filter: RealityKit.CollisionFilter
    /**
     * @paramLabel shapes
     * @paramLabel mode
     * @paramLabel filter
     */
    constructor(shapes: RealityKit.ShapeResource[], mode: RealityKit.CollisionComponent.Mode, filter: RealityKit.CollisionFilter);
}