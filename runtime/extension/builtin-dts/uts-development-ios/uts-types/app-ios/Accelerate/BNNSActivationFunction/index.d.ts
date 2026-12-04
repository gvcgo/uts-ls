import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that describe activation functions.
 */
export class BNNSActivationFunction{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * An activation function that returns its input.
     */
    static identity: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns its input when that is greater than or equal to zero, otherwise it returns zero.
     */
    static rectifiedLinear: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns its input when that is greater than or equal to zero, otherwise it returns its input multiplied by a specified value.
     */
    static leakyRectifiedLinear: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns the sigmoid function of its input.
     */
    static sigmoid: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns the hyperbolic tangent of its input.
     */
    static tanh: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns the scaled hyperbolic tangent of its input.
     */
    static scaledTanh: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns the absolute value of its input.
     */
    static abs: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns its input multiplied by a specified value.
     */
    static linear: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns its input clamped to a specified range.
     */
    static clamp: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns an arithmetic shift, preserving sign.
     */
    static integerLinearSaturate: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns an arithmetic shift, preserving sign for each channel.
     */
    static integerLinearSaturatePerChannel: Accelerate.BNNSActivationFunction
    /**
     * An activation function that returns the softmax function of its input.
     */
    static softmax: Accelerate.BNNSActivationFunction
}