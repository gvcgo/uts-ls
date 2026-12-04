import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedVector3Array extends ModelIO.MDLAnimatedValue{
    elementCount: Swift.Int
    /**
     * @paramLabel elementCount
     */
    constructor(elementCount: Swift.Int);
    constructor();
    /**
     * @paramLabel float3Array
     * @paramLabel atTime
     */
    set(float3Array: Swift.SIMD3<Swift.Float>[], atTime: Swift.Double): void;
    /**
     * @paramLabel double3Array
     * @paramLabel atTime
     */
    set(double3Array: Swift.SIMD3<Swift.Double>[], atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    float3Array(atTime: Swift.Double): Swift.SIMD3<Swift.Float>[];
    /**
     * @paramLabel atTime
     */
    double3Array(atTime: Swift.Double): Swift.SIMD3<Swift.Double>[];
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