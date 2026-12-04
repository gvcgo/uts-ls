import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Abstract node representing an image resampling filter.
 */
export class MPSNNScaleNode extends MetalPerformanceShaders.MPSNNFilterNode{
    /**
     * @paramLabel source
     * @paramLabel outputSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, outputSize: Metal.MTLSize);
    /**
     * @paramLabel source
     * @paramLabel transformProvider
     * @paramLabel outputSize
     */
    constructor(source: MetalPerformanceShaders.MPSNNImageNode, transformProvider: MetalPerformanceShaders.MPSImageTransformProvider, outputSize: Metal.MTLSize);
}