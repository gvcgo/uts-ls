import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A placeholder node denoting a neural network filter stage.
 */
export class MPSNNFilterNode extends ObjectiveC.NSObject{
    resultImage: MetalPerformanceShaders.MPSNNImageNode
    resultState: MetalPerformanceShaders.MPSNNStateNode
    resultStates: MetalPerformanceShaders.MPSNNStateNode[]
    paddingPolicy: MetalPerformanceShaders.MPSNNPadding
    label: Swift.String
    /**
     * @paramLabel withSource
     */
    gradientFilter(withSource: MetalPerformanceShaders.MPSNNImageNode): MetalPerformanceShaders.MPSNNGradientFilterNode;
    /**
     * @paramLabel withSources
     */
    gradientFilter(withSources: MetalPerformanceShaders.MPSNNImageNode[]): MetalPerformanceShaders.MPSNNGradientFilterNode;
    /**
     * @paramLabel withSources
     */
    gradientFilters(withSources: MetalPerformanceShaders.MPSNNImageNode[]): MetalPerformanceShaders.MPSNNGradientFilterNode[];
    /**
     * @paramLabel withSource
     */
    gradientFilters(withSource: MetalPerformanceShaders.MPSNNImageNode): MetalPerformanceShaders.MPSNNGradientFilterNode[];
    /**
     * @paramLabel withSourceGradient
     * @paramLabel nodeHandler
     */
    trainingGraph(withSourceGradient: MetalPerformanceShaders.MPSNNImageNode, nodeHandler: (param0: [MetalPerformanceShaders.MPSNNFilterNode, MetalPerformanceShaders.MPSNNFilterNode, MetalPerformanceShaders.MPSNNImageNode, MetalPerformanceShaders.MPSNNImageNode])=> void): MetalPerformanceShaders.MPSNNFilterNode[];
}