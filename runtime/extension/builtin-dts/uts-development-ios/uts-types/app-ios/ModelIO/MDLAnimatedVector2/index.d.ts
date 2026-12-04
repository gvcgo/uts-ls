import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedVector2 extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloat2(param1: Swift.SIMD2<Swift.Float>, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDouble2(param1: Swift.SIMD2<Swift.Double>, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    float2Value(atTime: Swift.Double): Swift.SIMD2<Swift.Float>;
    /**
     * @paramLabel atTime
     */
    double2Value(atTime: Swift.Double): Swift.SIMD2<Swift.Double>;
    constructor();
    /**
     * @paramLabel float2Array
     * @paramLabel atTimes
     */
    reset(float2Array: Swift.SIMD2<Swift.Float>[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel double2Array
     * @paramLabel atTimes
     */
    reset(double2Array: Swift.SIMD2<Swift.Double>[], atTimes: Swift.Double[]): void;
    float2Array: Swift.SIMD2<Swift.Float>[]
    double2Array: Swift.SIMD2<Swift.Double>[]
}