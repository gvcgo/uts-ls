import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export interface HasPhysicsBody<HasPhysicsBody> extends HasCollision, HasTransform{
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    addForce<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel relativeTo
     */
    addForce<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, at: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    addTorque<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    clearForcesAndTorques<HasPhysicsBody>(): void;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    applyLinearImpulse<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    applyAngularImpulse<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel _
     * @paramLabel at
     * @paramLabel relativeTo
     */
    applyImpulse<HasPhysicsBody>(param1: Swift.SIMD3<Swift.Float>, at: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    physicsBody: RealityKit.PhysicsBodyComponent
    /**
     * @paramLabel _
     * @paramLabel recursive
     */
    resetPhysicsTransform<HasPhysicsBody>(param1: RealityKit.Transform, recursive: Swift.Bool): void;
    /**
     * @paramLabel recursive
     */
    resetPhysicsTransform<HasPhysicsBody>(recursive: Swift.Bool): void;
}