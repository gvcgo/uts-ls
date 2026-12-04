import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface HasTransform<HasTransform>{
    transform: RealityKit.Transform
    scale: Swift.SIMD3<Swift.Float>
    /**
     * @paramLabel relativeTo
     */
    scale<HasTransform>(relativeTo: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    setScale<HasTransform>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    position: Swift.SIMD3<Swift.Float>
    /**
     * @paramLabel relativeTo
     */
    position<HasTransform>(relativeTo: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    setPosition<HasTransform>(param1: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    orientation: simd.simd_quatf
    /**
     * @paramLabel relativeTo
     */
    orientation<HasTransform>(relativeTo: RealityKit.Entity): simd.simd_quatf;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    setOrientation<HasTransform>(param1: simd.simd_quatf, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel relativeTo
     */
    transformMatrix<HasTransform>(relativeTo: RealityKit.Entity): simd.simd_float4x4;
    /**
     * @paramLabel _
     * @paramLabel relativeTo
     */
    setTransformMatrix<HasTransform>(param1: simd.simd_float4x4, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel position
     * @paramLabel from
     */
    convert<HasTransform>(position: Swift.SIMD3<Swift.Float>, from: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel direction
     * @paramLabel from
     */
    convert<HasTransform>(direction: Swift.SIMD3<Swift.Float>, from: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel normal
     * @paramLabel from
     */
    convert<HasTransform>(normal: Swift.SIMD3<Swift.Float>, from: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel transform
     * @paramLabel from
     */
    convert<HasTransform>(transform: RealityKit.Transform, from: RealityKit.Entity): RealityKit.Transform;
    /**
     * @paramLabel position
     * @paramLabel to
     */
    convert<HasTransform>(position: Swift.SIMD3<Swift.Float>, to: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel direction
     * @paramLabel to
     */
    convert<HasTransform>(direction: Swift.SIMD3<Swift.Float>, to: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel normal
     * @paramLabel to
     */
    convert<HasTransform>(normal: Swift.SIMD3<Swift.Float>, to: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel transform
     * @paramLabel to
     */
    convert<HasTransform>(transform: RealityKit.Transform, to: RealityKit.Entity): RealityKit.Transform;
    /**
     * @paramLabel at
     * @paramLabel from
     * @paramLabel upVector
     * @paramLabel relativeTo
     */
    look<HasTransform>(at: Swift.SIMD3<Swift.Float>, from: Swift.SIMD3<Swift.Float>, upVector: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel to
     * @paramLabel relativeTo
     */
    move<HasTransform>(to: RealityKit.Transform, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel to
     * @paramLabel relativeTo
     */
    move<HasTransform>(to: simd.simd_float4x4, relativeTo: RealityKit.Entity): void;
    /**
     * @paramLabel to
     * @paramLabel relativeTo
     * @paramLabel duration
     * @paramLabel timingFunction
     */
    move<HasTransform>(to: RealityKit.Transform, relativeTo: RealityKit.Entity, duration: Swift.Double, timingFunction: RealityKit.AnimationTimingFunction): RealityKit.AnimationPlaybackController;
    /**
     * @paramLabel to
     * @paramLabel relativeTo
     * @paramLabel duration
     * @paramLabel timingFunction
     */
    move<HasTransform>(to: simd.simd_float4x4, relativeTo: RealityKit.Entity, duration: Swift.Double, timingFunction: RealityKit.AnimationTimingFunction): RealityKit.AnimationPlaybackController;
    /**
     * @paramLabel recursive
     * @paramLabel relativeTo
     * @paramLabel excludeInactive
     */
    visualBounds<HasTransform>(recursive: Swift.Bool, relativeTo: RealityKit.Entity, excludeInactive: Swift.Bool): RealityKit.BoundingBox;
}