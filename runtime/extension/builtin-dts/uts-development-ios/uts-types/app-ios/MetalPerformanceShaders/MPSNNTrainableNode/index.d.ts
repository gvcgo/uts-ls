import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A protocol that defines methods that determine whether and when neural network training parameters are updated.
 */
export interface MPSNNTrainableNode<MPSNNTrainableNode> extends NSObjectProtocol{
    trainingStyle: MetalPerformanceShaders.MPSNNTrainingStyle
}