import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A set of parameters that describe common activation functions.
 */
export class BNNSActivation{
    /**
     * Returns a new common activation function parameters structure that uses the specified function, alpha, beta, integer scale, offset, and shift.
     */
    constructor();
    /**
     * Returns a new common activation function parameters structure that uses the specified function, alpha, beta, integer scale, offset, and shift.
     * @paramLabel function
     * @paramLabel alpha
     * @paramLabel beta
     * @paramLabel iscale
     * @paramLabel ioffset
     * @paramLabel ishift
     * @paramLabel iscale_per_channel
     * @paramLabel ioffset_per_channel
     * @paramLabel ishift_per_channel
     */
    constructor(_function: Accelerate.BNNSActivationFunction, alpha: Swift.Float, beta: Swift.Float, iscale: Swift.Int32, ioffset: Swift.Int32, ishift: Swift.Int32, iscale_per_channel: Swift.UnsafePointer<Swift.Int32>, ioffset_per_channel: Swift.UnsafePointer<Swift.Int32>, ishift_per_channel: Swift.UnsafePointer<Swift.Int32>);
    /**
     * Returns a new common activation function parameters structure that uses the specified function, alpha, beta, integer scale, offset, and shift.
     * @paramLabel function
     * @paramLabel alpha
     * @paramLabel beta
     */
    constructor(_function: Accelerate.BNNSActivationFunction, alpha: Swift.Float, beta: Swift.Float);
    /**
     * Identity activation function.
     */
    static identity: Accelerate.BNNSActivation
    /**
     * Returns an activation function that computes an arithmetic shift, preserving sign.
     * @paramLabel scale
     * @paramLabel offset
     * @paramLabel shift
     */
    static integerLinearSaturate(scale: Swift.Int32, offset: Swift.Int32, shift: Swift.Int32): Accelerate.BNNSActivation;
    /**
     * Returns an activation function that computes an arithmetic shift, preserving sign for each channel.
     * @paramLabel scale
     * @paramLabel offset
     * @paramLabel shift
     */
    static integerLinearSaturatePerChannel(scale: Swift.UnsafePointer<Swift.Int32>, offset: Swift.UnsafePointer<Swift.Int32>, shift: Swift.UnsafePointer<Swift.Int32>): Accelerate.BNNSActivation;
}