import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A representation of a bilinear resampling filter.
 */
export class MPSNNBilinearScaleNode extends MetalPerformanceShaders.MPSNNScaleNode{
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