import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that specifies properties used by a loss kernel.
 */
export class MPSCNNLossDescriptor extends ObjectiveC.NSObject{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    reduceAcrossBatch: Swift.Bool
    weight: Swift.Float
    labelSmoothing: Swift.Float
    numberOfClasses: Swift.Int
    epsilon: Swift.Float
    delta: Swift.Float
    /**
     * @paramLabel type
     * @paramLabel reductionType
     */
    constructor(type: MetalPerformanceShaders.MPSCNNLossType, reductionType: MetalPerformanceShaders.MPSCNNReductionType);
}