import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class BoundingBox{
    static empty: RealityKit.BoundingBox
    min: Swift.SIMD3<Swift.Float>
    max: Swift.SIMD3<Swift.Float>
    constructor();
    /**
     * @paramLabel min
     * @paramLabel max
     */
    constructor(min: Swift.SIMD3<Swift.Float>, max: Swift.SIMD3<Swift.Float>);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    center: Swift.SIMD3<Swift.Float>
    extents: Swift.SIMD3<Swift.Float>
    boundingRadius: Swift.Float
    isEmpty: Swift.Bool
    /**
     * @paramLabel _
     */
    union(param1: Swift.SIMD3<Swift.Float>): RealityKit.BoundingBox;
    /**
     * @paramLabel _
     */
    formUnion(param1: Swift.SIMD3<Swift.Float>): void;
    /**
     * @paramLabel _
     */
    union(param1: RealityKit.BoundingBox): RealityKit.BoundingBox;
    /**
     * @paramLabel _
     */
    formUnion(param1: RealityKit.BoundingBox): void;
    /**
     * @paramLabel _
     */
    contains(param1: Swift.SIMD3<Swift.Float>): Swift.Bool;
    /**
     * @paramLabel _
     */
    contains(param1: RealityKit.BoundingBox): Swift.Bool;
    /**
     * @paramLabel _
     */
    intersects(param1: RealityKit.BoundingBox): Swift.Bool;
    /**
     * @paramLabel by
     */
    transformed(by: simd.simd_float4x4): RealityKit.BoundingBox;
    /**
     * @paramLabel by
     */
    transform(by: simd.simd_float4x4): void;
    /**
     * @paramLabel toPoint
     */
    distanceSquared(toPoint: Swift.SIMD3<Swift.Float>): Swift.Float;
}