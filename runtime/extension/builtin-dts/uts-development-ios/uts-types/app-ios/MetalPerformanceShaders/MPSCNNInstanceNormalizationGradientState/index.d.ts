import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An object that stores information required to execute a gradient pass for instance normalization.
 */
export class MPSCNNInstanceNormalizationGradientState extends MetalPerformanceShaders.MPSNNGradientState{
    instanceNormalization: MetalPerformanceShaders.MPSCNNInstanceNormalization
    gamma: Metal.MTLBuffer
    beta: Metal.MTLBuffer
    gradientForGamma: Metal.MTLBuffer
    gradientForBeta: Metal.MTLBuffer
    /**
     * @paramLabel device
     * @paramLabel resourceList
     */
    constructor(device: Metal.MTLDevice, resourceList: MetalPerformanceShaders.MPSStateResourceList);
    /**
     * @paramLabel resources
     */
    constructor(resources: Metal.MTLResource[]);
}