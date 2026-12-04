import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

/**
 * An object that exposes a gradient convolution kernel's gradient with respect to weights and biases.
 */
export class MPSCNNConvolutionGradientState extends MetalPerformanceShaders.MPSNNGradientState{
    gradientForWeights: Metal.MTLBuffer
    gradientForBiases: Metal.MTLBuffer
    convolution: MetalPerformanceShaders.MPSCNNConvolution
    gradientForWeightsLayout: MetalPerformanceShaders.MPSCNNConvolutionWeightsLayout
    /**
     * @paramLabel device
     * @paramLabel bufferSize
     */
    constructor(device: Metal.MTLDevice, bufferSize: Swift.Int);
    /**
     * @paramLabel device
     * @paramLabel textureDescriptor
     */
    constructor(device: Metal.MTLDevice, textureDescriptor: Metal.MTLTextureDescriptor);
    /**
     * @paramLabel resource
     */
    constructor(resource: Metal.MTLResource);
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