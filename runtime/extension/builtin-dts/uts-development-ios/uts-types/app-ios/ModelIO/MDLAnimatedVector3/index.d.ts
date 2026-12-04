import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedVector3 extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloat3(param1: Swift.SIMD3<Swift.Float>, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDouble3(param1: Swift.SIMD3<Swift.Double>, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    float3Value(atTime: Swift.Double): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel atTime
     */
    double3Value(atTime: Swift.Double): Swift.SIMD3<Swift.Double>;
    constructor();
    /**
     * @paramLabel float3Array
     * @paramLabel atTimes
     */
    reset(float3Array: Swift.SIMD3<Swift.Float>[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel double3Array
     * @paramLabel atTimes
     */
    reset(double3Array: Swift.SIMD3<Swift.Double>[], atTimes: Swift.Double[]): void;
    float3Array: Swift.SIMD3<Swift.Float>[]
    double3Array: Swift.SIMD3<Swift.Double>[]
}