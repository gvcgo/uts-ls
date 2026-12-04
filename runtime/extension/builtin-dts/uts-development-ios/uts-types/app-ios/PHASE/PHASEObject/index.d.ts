import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object in the scene.
 */
export class PHASEObject extends ObjectiveC.NSObject{
    /**
     * Creates an object in the scene.
     * @paramLabel engine
     */
    constructor(engine: PHASE.PHASEEngine);
    /**
     * Adds the given object as a child.
     * @paramLabel _
     */
    addChild(param1: PHASE.PHASEObject): void;
    /**
     * Removes the given object as a child.
     * @paramLabel _
     */
    removeChild(param1: PHASE.PHASEObject): void;
    /**
     * Removes all child objects from the given object.
     */
    removeChildren(): void;
    /**
     * The object that this instance positions and orients relative to in the scene.
     */
    parent: PHASE.PHASEObject
    /**
     * Objects that position and orient in the scene relative to the given object.
     */
    children: PHASE.PHASEObject[]
    /**
     * A vector that points right in the local coordinate space.
     */
    static right: Swift.SIMD3<Swift.Float>
    /**
     * A vector that points up in the local coordinate space.
     */
    static up: Swift.SIMD3<Swift.Float>
    /**
     * A vector that points forward in the local coordinate space.
     */
    static forward: Swift.SIMD3<Swift.Float>
    /**
     * A matrix, in local coordinates, that determines the object's pose in the scene.
     */
    transform: simd.simd_float4x4
    /**
     * A matrix, in scene coordinates, that determines the object’s pose in the scene.
     */
    worldTransform: simd.simd_float4x4
}