import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A class that stores weights and biases.
 */
export class MPSCNNConvolutionWeightsAndBiasesState extends MetalPerformanceShaders.MPSState{
    weights: Metal.MTLBuffer
    biases: Metal.MTLBuffer
    weightsOffset: Swift.Int
    biasesOffset: Swift.Int
    /**
     * @paramLabel weights
     * @paramLabel biases
     */
    constructor(weights: Metal.MTLBuffer, biases: Metal.MTLBuffer);
    /**
     * @paramLabel device
     * @paramLabel cnnConvolutionDescriptor
     */
    constructor(device: Metal.MTLDevice, cnnConvolutionDescriptor: MetalPerformanceShaders.MPSCNNConvolutionDescriptor);
    /**
     * @paramLabel with
     * @paramLabel cnnConvolutionDescriptor
     */
    static temporaryCNNConvolutionWeightsAndBiasesState(_with: Metal.MTLCommandBuffer, cnnConvolutionDescriptor: MetalPerformanceShaders.MPSCNNConvolutionDescriptor): MPSCNNConvolutionWeightsAndBiasesState;
    /**
     * @paramLabel weights
     * @paramLabel weightsOffset
     * @paramLabel biases
     * @paramLabel biasesOffset
     * @paramLabel cnnConvolutionDescriptor
     */
    constructor(weights: Metal.MTLBuffer, weightsOffset: Swift.Int, biases: Metal.MTLBuffer, biasesOffset: Swift.Int, cnnConvolutionDescriptor: MetalPerformanceShaders.MPSCNNConvolutionDescriptor);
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