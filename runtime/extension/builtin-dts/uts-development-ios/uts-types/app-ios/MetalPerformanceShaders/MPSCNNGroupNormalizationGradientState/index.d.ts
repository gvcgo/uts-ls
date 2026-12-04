import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCNNGroupNormalizationGradientState extends MetalPerformanceShaders.MPSNNGradientState{
    groupNormalization: MetalPerformanceShaders.MPSCNNGroupNormalization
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