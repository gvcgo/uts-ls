import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AnchorEntity extends RealityKit.Entity{
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: RealityKit.AnchoringComponent.Target);
    /**
     * @paramLabel world
     */
    constructor(world: Swift.SIMD3<Swift.Float>);
    /**
     * @paramLabel world
     */
    constructor(world: simd.simd_float4x4);
    /**
     * @paramLabel plane
     * @paramLabel classification
     * @paramLabel minimumBounds
     */
    constructor(plane: RealityKit.AnchoringComponent.Target.Alignment, classification: RealityKit.AnchoringComponent.Target.Classification, minimumBounds: Swift.SIMD2<Swift.Float>);
}