import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * An optimizer that represents the adaptive moment estimation algorithm.
 */
export class MLCAdamOptimizer extends MLCompute.MLCOptimizer{
    /**
     * The coefficent for computing running averages of gradient.
     */
    beta1: Swift.Float
    /**
     * The coefficent for computing running averages of square of gradient.
     */
    beta2: Swift.Float
    /**
     * The epsilon value for improving numerical stability.
     */
    epsilon: Swift.Float
    /**
     * A Boolean value that indicates whether to use a variant of the algorithm.
     */
    usesAMSGrad: Swift.Bool
    /**
     * The initial timestep for the update.
     */
    timeStep: Swift.Int
    /**
     * Creates an Adam optimizer with the values you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor);
    /**
     * Creates an Adam optimizer with the values you specify.
     * @paramLabel descriptor
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel epsilon
     * @paramLabel timeStep
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor, beta1: Swift.Float, beta2: Swift.Float, epsilon: Swift.Float, timeStep: Swift.Int);
    /**
     * Creates an Adam optimizer with the values you specify.
     * @paramLabel descriptor
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel epsilon
     * @paramLabel usesAMSGrad
     * @paramLabel timeStep
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor, beta1: Swift.Float, beta2: Swift.Float, epsilon: Swift.Float, usesAMSGrad: Swift.Bool, timeStep: Swift.Int);
}