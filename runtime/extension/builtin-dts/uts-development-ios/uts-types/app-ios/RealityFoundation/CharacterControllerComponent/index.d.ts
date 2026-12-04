export * from "./CollisionFlags"
export * from "./Collision"

import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class CharacterControllerComponent{
    constructor();
    /**
     * @paramLabel radius
     * @paramLabel height
     * @paramLabel skinWidth
     * @paramLabel slopeLimit
     * @paramLabel stepLimit
     * @paramLabel upVector
     * @paramLabel collisionFilter
     */
    constructor(radius: Swift.Float, height: Swift.Float, skinWidth: Swift.Float, slopeLimit: Swift.Float, stepLimit: Swift.Float, upVector: Swift.SIMD3<Swift.Float>, collisionFilter: RealityKit.CollisionFilter);
    radius: Swift.Float
    height: Swift.Float
    skinWidth: Swift.Float
    slopeLimit: Swift.Float
    stepLimit: Swift.Float
    upVector: Swift.SIMD3<Swift.Float>
    collisionFilter: RealityKit.CollisionFilter
    static defaultRadius: Swift.Float
    static defaultHeight: Swift.Float
    static defaultSkinWidth: Swift.Float
    static defaultSlopeLimit: Swift.Float
    static defaultStepLimit: Swift.Float
    static defaultUpVector: Swift.SIMD3<Swift.Float>
}