import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNLossGradientNode extends MetalPerformanceShaders.MPSNNGradientFilterNode{
    lossType: MetalPerformanceShaders.MPSCNNLossType
    reductionType: MetalPerformanceShaders.MPSCNNReductionType
    numberOfClasses: Swift.Int
    reduceAcrossBatch: Swift.Bool
    weight: Swift.Float
    labelSmoothing: Swift.Float
    epsilon: Swift.Float
    delta: Swift.Float
    isLabelsGradientFilter: Swift.Bool
    propertyCallBack: MetalPerformanceShaders.MPSNNLossCallback
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel gradientState
     * @paramLabel lossDescriptor
     * @paramLabel isLabelsGradientFilter
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor, isLabelsGradientFilter: Swift.Bool);
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel labels
     * @paramLabel weights
     * @paramLabel gradientState
     * @paramLabel lossDescriptor
     * @paramLabel isLabelsGradientFilter
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, weights: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor, isLabelsGradientFilter: Swift.Bool);
    /**
     * @paramLabel sourceGradient
     * @paramLabel sourceImage
     * @paramLabel labels
     * @paramLabel gradientState
     * @paramLabel lossDescriptor
     * @paramLabel isLabelsGradientFilter
     */
    constructor(sourceGradient: MetalPerformanceShaders.MPSNNImageNode, sourceImage: MetalPerformanceShaders.MPSNNImageNode, labels: MetalPerformanceShaders.MPSNNImageNode, gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor, isLabelsGradientFilter: Swift.Bool);
    /**
     * @paramLabel sources
     * @paramLabel gradientState
     * @paramLabel lossDescriptor
     * @paramLabel isLabelsGradientFilter
     */
    constructor(sources: MetalPerformanceShaders.MPSNNImageNode[], gradientState: MetalPerformanceShaders.MPSNNGradientStateNode, lossDescriptor: MetalPerformanceShaders.MPSCNNLossDescriptor, isLabelsGradientFilter: Swift.Bool);
}