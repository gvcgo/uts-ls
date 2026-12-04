import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class BNNSSparsityParameters{
    constructor();
    /**
     * @paramLabel flags
     * @paramLabel sparsity_ratio
     * @paramLabel sparsity_type
     * @paramLabel target_system
     */
    constructor(flags: Swift.UInt64, sparsity_ratio: [Swift.UInt32, Swift.UInt32], sparsity_type: Accelerate.BNNSSparsityType, target_system: Accelerate.BNNSTargetSystem);
}