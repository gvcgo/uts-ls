export * from "./TargetAlignment"
export * from "./Target"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * A mathematical ray you use to find 3D positions on real-world surfaces. 
 */
export class ARRaycastQuery extends ObjectiveC.NSObject{
    /**
     * A 3D coordinate that defines the ray's starting place.
     */
    origin: Swift.SIMD3<Swift.Float>
    /**
     * A vector that describes the ray's trajectory in 3D space. 
     */
    direction: Swift.SIMD3<Swift.Float>
    /**
     * A plane type that allows the raycast to terminate if it's encountered.
     */
    target: ARKit.ARRaycastQuery.Target
    /**
     * The target's alignment with respect to gravity.
     */
    targetAlignment: ARKit.ARRaycastQuery.TargetAlignment
    /**
     * Creates a new raycast query.
     * @paramLabel origin
     * @paramLabel direction
     * @paramLabel allowing
     * @paramLabel alignment
     */
    constructor(origin: Swift.SIMD3<Swift.Float>, direction: Swift.SIMD3<Swift.Float>, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment);
}