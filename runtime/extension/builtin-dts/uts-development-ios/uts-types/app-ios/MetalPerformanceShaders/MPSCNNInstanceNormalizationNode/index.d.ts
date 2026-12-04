import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of an instance normalization kernel.
 */
export class MPSCNNInstanceNormalizationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    trainingStyle: MetalPerformanceShaders.MPSNNTrainingStyle
    /**
     * @paramLabel source
     * @paramLabel dataSource
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, dataSource: MetalPerformanceShaders.MPSCNNInstanceNormalizationDataSource);
}