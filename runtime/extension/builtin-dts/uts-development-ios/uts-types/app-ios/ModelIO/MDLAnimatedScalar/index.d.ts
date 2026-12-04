import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedScalar extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloat(param1: Swift.Float, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDouble(param1: Swift.Double, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    floatValue(atTime: Swift.Double): Swift.Float;
    /**
     * @paramLabel atTime
     */
    doubleValue(atTime: Swift.Double): Swift.Double;
    constructor();
    /**
     * @paramLabel floatArray
     * @paramLabel atTimes
     */
    reset(floatArray: Swift.Float[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel doubleArray
     * @paramLabel atTimes
     */
    reset(doubleArray: Swift.Double[], atTimes: Swift.Double[]): void;
    floatArray: Swift.Float[]
    doubleArray: Swift.Double[]
}