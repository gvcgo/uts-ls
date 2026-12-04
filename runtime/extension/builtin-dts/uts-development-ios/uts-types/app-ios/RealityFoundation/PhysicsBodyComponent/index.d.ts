import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class PhysicsBodyComponent{
    mode: RealityKit.PhysicsBodyMode
    massProperties: RealityKit.PhysicsMassProperties
    material: RealityKit.PhysicsMaterialResource
    isTranslationLocked: [Swift.Bool, Swift.Bool, Swift.Bool]
    isRotationLocked: [Swift.Bool, Swift.Bool, Swift.Bool]
    isContinuousCollisionDetectionEnabled: Swift.Bool
    constructor();
    /**
     * @paramLabel massProperties
     * @paramLabel material
     * @paramLabel mode
     */
    constructor(massProperties: RealityKit.PhysicsMassProperties, material: RealityKit.PhysicsMaterialResource, mode: RealityKit.PhysicsBodyMode);
    /**
     * @paramLabel shapes
     * @paramLabel density
     * @paramLabel material
     * @paramLabel mode
     */
    constructor(shapes: RealityKit.ShapeResource[], density: Swift.Float, material: RealityKit.PhysicsMaterialResource, mode: RealityKit.PhysicsBodyMode);
    /**
     * @paramLabel shapes
     * @paramLabel mass
     * @paramLabel material
     * @paramLabel mode
     */
    constructor(shapes: RealityKit.ShapeResource[], mass: Swift.Float, material: RealityKit.PhysicsMaterialResource, mode: RealityKit.PhysicsBodyMode);
}