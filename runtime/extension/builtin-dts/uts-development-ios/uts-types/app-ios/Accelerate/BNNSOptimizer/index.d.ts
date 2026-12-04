import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export interface BNNSOptimizer{
    /**
     * @paramLabel parameters
     * @paramLabel gradients
     * @paramLabel accumulators
     * @paramLabel filterParameters
     */
    step<BNNSOptimizer>(parameters: Accelerate.BNNSNDArrayDescriptor[], gradients: Accelerate.BNNSNDArrayDescriptor[], accumulators: Accelerate.BNNSNDArrayDescriptor[], filterParameters: Accelerate.BNNSFilterParameters): void;
    bnnsOptimizerFunction: Accelerate.BNNSOptimizerFunction
    accumulatorCountMultiplier: Swift.Int
    /**
     * @paramLabel parameters
     * @paramLabel gradients
     * @paramLabel accumulators
     * @paramLabel filterParameters
     */
    step<BNNSOptimizer>(parameters: Accelerate.BNNSNDArrayDescriptor[], gradients: Accelerate.BNNSNDArrayDescriptor[], accumulators: Accelerate.BNNSNDArrayDescriptor[], filterParameters: Accelerate.BNNSFilterParameters): void;
}