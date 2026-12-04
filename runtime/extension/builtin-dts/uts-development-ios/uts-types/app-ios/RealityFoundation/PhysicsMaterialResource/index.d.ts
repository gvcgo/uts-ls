import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class PhysicsMaterialResource{
    static default: RealityKit.PhysicsMaterialResource
    /**
     * @paramLabel friction
     * @paramLabel restitution
     */
    static generate(friction: Swift.Float, restitution: Swift.Float): RealityKit.PhysicsMaterialResource;
    /**
     * @paramLabel staticFriction
     * @paramLabel dynamicFriction
     * @paramLabel restitution
     */
    static generate(staticFriction: Swift.Float, dynamicFriction: Swift.Float, restitution: Swift.Float): RealityKit.PhysicsMaterialResource;
}