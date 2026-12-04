import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * An optimizer that represents the root mean square propagation algorithm.
 */
export class MLCRMSPropOptimizer extends MLCompute.MLCOptimizer{
    /**
     * A hyper-parameter that specifies the momentum factor.
     */
    momentumScale: Swift.Float
    /**
     * The constant for smoothing.
     */
    alpha: Swift.Float
    /**
     * The epsilon value you use to improve numerical stability.
     */
    epsilon: Swift.Float
    /**
     * A Boolean that indicates whether you compute the centered RMSProp.
     */
    isCentered: Swift.Bool
    /**
     * Creates an RMSProp optimizer with the descriptor, momentum scale, smoothing, epsilon, and option to compute the centered RMSProp that you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor);
    /**
     * Creates an RMSProp optimizer with the descriptor, momentum scale, smoothing, epsilon, and option to compute the centered RMSProp that you specify.
     * @paramLabel descriptor
     * @paramLabel momentumScale
     * @paramLabel alpha
     * @paramLabel epsilon
     * @paramLabel isCentered
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor, momentumScale: Swift.Float, alpha: Swift.Float, epsilon: Swift.Float, isCentered: Swift.Bool);
}