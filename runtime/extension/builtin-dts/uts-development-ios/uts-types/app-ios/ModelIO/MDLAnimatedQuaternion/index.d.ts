import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';
import * as simd from 'simd';

export class MDLAnimatedQuaternion extends ModelIO.MDLAnimatedValue{
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setFloatQuaternion(param1: simd.simd_quatf, atTime: Swift.Double): void;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    setDoubleQuaternion(param1: simd.simd_quatd, atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    floatQuaternionValue(atTime: Swift.Double): simd.simd_quatf;
    /**
     * @paramLabel atTime
     */
    doubleQuaternionValue(atTime: Swift.Double): simd.simd_quatd;
    constructor();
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