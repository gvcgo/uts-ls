import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedVector4 extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloat4(param1: Swift.SIMD4<Swift.Float>, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDouble4(param1: Swift.SIMD4<Swift.Double>, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    float4Value(atTime: Swift.Double): Swift.SIMD4<Swift.Float>;
    /**
     * @paramLabel atTime
     */
    double4Value(atTime: Swift.Double): Swift.SIMD4<Swift.Double>;
    constructor();
    /**
     * @paramLabel float4Array
     * @paramLabel atTimes
     */
    reset(float4Array: Swift.SIMD4<Swift.Float>[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel double4Array
     * @paramLabel atTimes
     */
    reset(double4Array: Swift.SIMD4<Swift.Double>[], atTimes: Swift.Double[]): void;
    float4Array: Swift.SIMD4<Swift.Float>[]
    double4Array: Swift.SIMD4<Swift.Double>[]
}