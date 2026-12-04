import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A placeholder node denoting the position of a neural network image in a graph.
 */
export class MPSNNImageNode extends ObjectiveC.NSObject{
    /**
     * @paramLabel handle
     */
    constructor(handle: MetalPerformanceShaders.MPSHandle);
    /**
     * @paramLabel with
     */
    static exportedNode(_with: MetalPerformanceShaders.MPSHandle): MPSNNImageNode;
    handle: MetalPerformanceShaders.MPSHandle
    format: MetalPerformanceShaders.MPSImageFeatureChannelFormat
    imageAllocator: MetalPerformanceShaders.MPSImageAllocator
    exportFromGraph: Swift.Bool
    synchronizeResource: Swift.Bool
    stopGradient: Swift.Bool
}