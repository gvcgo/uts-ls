import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * An optimizer that represents the stochastic gradient decent algorithm.
 */
export class MLCSGDOptimizer extends MLCompute.MLCOptimizer{
    /**
     * A hyper-parameter specifying the momentum factor.
     */
    momentumScale: Swift.Float
    /**
     * A Boolean that indicates whether you enable Nesterov momentum.
     */
    usesNesterovMomentum: Swift.Bool
    /**
     * Create an SGD optimizer with the descriptor, momentum scale, and option to enable Nesterov momentum that you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor);
    /**
     * Create an SGD optimizer with the descriptor, momentum scale, and option to enable Nesterov momentum that you specify.
     * @paramLabel descriptor
     * @paramLabel momentumScale
     * @paramLabel usesNesterovMomentum
     */
    constructor(descriptor: MLCompute.MLCOptimizerDescriptor, momentumScale: Swift.Float, usesNesterovMomentum: Swift.Bool);
}