import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A recurrent neural network layer for inference on Metal Performance Shaders images.
 */
export class MPSRNNImageInferenceLayer extends MetalPerformanceShaders.MPSCNNKernel{
    inputFeatureChannels: Swift.Int
    outputFeatureChannels: Swift.Int
    numberOfLayers: Swift.Int
    recurrentOutputIsTemporary: Swift.Bool
    storeAllIntermediateStates: Swift.Bool
    bidirectionalCombineMode: MetalPerformanceShaders.MPSRNNBidirectionalCombineMode
    /**
     * @paramLabel device
     * @paramLabel rnnDescriptor
     */
    constructor(device: Metal.MTLDevice, rnnDescriptor: MetalPerformanceShaders.MPSRNNDescriptor);
    /**
     * @paramLabel device
     * @paramLabel rnnDescriptors
     */
    constructor(device: Metal.MTLDevice, rnnDescriptors: MetalPerformanceShaders.MPSRNNDescriptor[]);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationImages
     * @paramLabel recurrentInputState
     * @paramLabel recurrentOutputStates
     */
    encodeSequence(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationImages: MetalPerformanceShaders.MPSImage[], recurrentInputState: MetalPerformanceShaders.MPSRNNRecurrentImageState, recurrentOutputStates: Foundation.NSMutableArray): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceSequence
     * @paramLabel destinationForwardImages
     * @paramLabel destinationBackwardImages
     */
    encodeBidirectionalSequence(commandBuffer: Metal.MTLCommandBuffer, sourceSequence: MetalPerformanceShaders.MPSImage[], destinationForwardImages: MetalPerformanceShaders.MPSImage[], destinationBackwardImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSRNNImageInferenceLayer;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}