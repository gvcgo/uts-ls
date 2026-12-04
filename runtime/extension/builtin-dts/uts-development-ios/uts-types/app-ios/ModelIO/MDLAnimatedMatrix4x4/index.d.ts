import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';
import * as simd from 'simd';

export class MDLAnimatedMatrix4x4 extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloat4x4(param1: simd.simd_float4x4, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDouble4x4(param1: simd.simd_double4x4, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    float4x4Value(atTime: Swift.Double): simd.simd_float4x4;
    /**
     * @paramLabel atTime
     */
    double4x4Value(atTime: Swift.Double): simd.simd_double4x4;
    constructor();
    /**
     * @paramLabel float4x4Array
     * @paramLabel atTimes
     */
    reset(float4x4Array: simd.simd_float4x4[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel double4Array
     * @paramLabel atTimes
     */
    reset(double4Array: simd.simd_double4x4[], atTimes: Swift.Double[]): void;
    float4x4Array: simd.simd_float4x4[]
    double4x4Array: simd.simd_double4x4[]
}