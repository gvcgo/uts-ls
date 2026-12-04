import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class Transform{
    static identity: RealityKit.Transform
    scale: Swift.SIMD3<Swift.Float>
    rotation: simd.simd_quatf
    translation: Swift.SIMD3<Swift.Float>
    matrix: simd.simd_float4x4
    constructor();
    /**
     * @paramLabel scale
     * @paramLabel rotation
     * @paramLabel translation
     */
    constructor(scale: Swift.SIMD3<Swift.Float>, rotation: simd.simd_quatf, translation: Swift.SIMD3<Swift.Float>);
    /**
     * @paramLabel pitch
     * @paramLabel yaw
     * @paramLabel roll
     */
    constructor(pitch: Swift.Float, yaw: Swift.Float, roll: Swift.Float);
    /**
     * @paramLabel matrix
     */
    constructor(matrix: simd.simd_float4x4);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}