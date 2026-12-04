import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a batch normalization kernel.
 */
export class MPSCNNBatchNormalizationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    flags: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
    trainingStyle: MetalPerformanceShaders.MPSNNTrainingStyle
    /**
     * @paramLabel source
     * @paramLabel dataSource
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, dataSource: MetalPerformanceShaders.MPSCNNBatchNormalizationDataSource);
}