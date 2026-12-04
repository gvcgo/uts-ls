import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedScalarArray extends ModelIO.MDLAnimatedValue{
    elementCount: Swift.Int
    /**
     * @paramLabel elementCount
     */
    constructor(elementCount: Swift.Int);
    constructor();
    /**
     * @paramLabel floatArray
     * @paramLabel atTime
     */
    set(floatArray: Swift.Float[], atTime: Swift.Double): void;
    /**
     * @paramLabel doubleArray
     * @paramLabel atTime
     */
    set(doubleArray: Swift.Double[], atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    floatArray(atTime: Swift.Double): Swift.Float[];
    /**
     * @paramLabel atTime
     */
    doubleArray(atTime: Swift.Double): Swift.Double[];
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