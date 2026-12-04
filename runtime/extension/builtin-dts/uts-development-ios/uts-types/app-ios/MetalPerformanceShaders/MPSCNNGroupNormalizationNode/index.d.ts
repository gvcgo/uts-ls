import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCNNGroupNormalizationNode extends MetalPerformanceShaders.MPSNNFilterNode{
    trainingStyle: MetalPerformanceShaders.MPSNNTrainingStyle
    /**
     * @paramLabel source
     * @paramLabel dataSource
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, dataSource: MetalPerformanceShaders.MPSCNNGroupNormalizationDataSource);
}