import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

export class MDLAnimatedQuaternionArray extends ModelIO.MDLAnimatedValue{
    elementCount: Swift.Int
    /**
     * @paramLabel elementCount
     */
    constructor(elementCount: Swift.Int);
    constructor();
    /**
     * @paramLabel floatQuaternionArray
     * @paramLabel atTime
     */
    set(floatQuaternionArray: simd.simd_quatf[], atTime: Swift.Double): void;
    /**
     * @paramLabel doubleQuaternionArray
     * @paramLabel atTime
     */
    set(doubleQuaternionArray: simd.simd_quatd[], atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    floatQuaternionArray(atTime: Swift.Double): simd.simd_quatf[];
    /**
     * @paramLabel atTime
     */
    doubleQuaternionArray(atTime: Swift.Double): simd.simd_quatd[];
    /**
     * @paramLabel floatQuaternionArray
     * @paramLabel atTimes
     */
    reset(floatQuaternionArray: simd.simd_quatf[], atTimes: Swift.Double[]): void;
    /**
     * @paramLabel doubleQuaternionArray
     * @paramLabel atTimes
     */
    reset(doubleQuaternionArray: simd.simd_quatd[], atTimes: Swift.Double[]): void;
    floatQuaternionArray: simd.simd_quatf[]
    doubleQuaternionArray: simd.simd_quatd[]
}