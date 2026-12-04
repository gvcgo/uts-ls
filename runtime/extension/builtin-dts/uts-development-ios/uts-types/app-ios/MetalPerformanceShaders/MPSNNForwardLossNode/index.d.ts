import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNForwardLossNode extends MetalPerformanceShaders.MPSNNFilterNode{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    numberOfClasses: Swift.Int
    reduceAcrossBatch: Swift.Bool
    weight: Swift.Float
    labelSmoothing: Swift.Float
    epsilon: Swift.Float
    delta: Swift.Float
    propertyCallBack: MetalPerformanceShaders.MPSNNLossCallback
    /**
     * @paramLabel source
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel lossDescriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSNNImageNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    /**
     * @paramLabel source
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel lossDescriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSNNImageNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    /**
     * @paramLabel source
     * @paramLabel labels
     * @paramLabel lossDescriptor
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    /**
     * @paramLabel sources
     * @paramLabel lossDescriptor
     */
    constructor(sources: MetalPerformanceShaders.MPSNNImageNode[], lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor);
    /**
     * @paramLabel withSources
     */
    gradientFilter(withSources: MetalPerformanceShaders.MPSNNImageNode[]): MetalPerformanceShaders.MPSNNLossGradientNode;
    /**
     * @paramLabel withSources
     */
    gradientFilters(withSources: MetalPerformanceShaders.MPSNNImageNode[]): MetalPerformanceShaders.MPSNNLossGradientNode[];
    /**
     * @paramLabel withSource
     */
    gradientFilter(withSource: MetalPerformanceShaders.MPSNNImageNode): MetalPerformanceShaders.MPSNNLossGradientNode;
    /**
     * @paramLabel withSource
     */
    gradientFilters(withSource: MetalPerformanceShaders.MPSNNImageNode): MetalPerformanceShaders.MPSNNLossGradientNode[];
}