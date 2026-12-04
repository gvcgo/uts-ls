import * as RealityKit from 'RealityKit';

export class TriggerVolume extends RealityKit.Entity{
    constructor();
    /**
     * @paramLabel shape
     * @paramLabel filter
     */
    constructor(shape: RealityKit.ShapeResource, filter: RealityKit.CollisionFilter);
    /**
     * @paramLabel shapes
     * @paramLabel filter
     */
    constructor(shapes: RealityKit.ShapeResource[], filter: RealityKit.CollisionFilter);
}