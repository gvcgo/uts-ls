import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A recurrent neural network layer for inference on Metal Performance Shaders matrices.
 */
export class MPSRNNMatrixInferenceLayer extends MetalPerformanceShaders.MPSKernel{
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
     * @paramLabel sourceMatrices
     * @paramLabel sourceOffsets
     * @paramLabel destinationMatrices
     * @paramLabel destinationOffsets
     * @paramLabel recurrentInputState
     * @paramLabel recurrentOutputStates
     */
    encodeSequence(commandBuffer: Metal.MTLCommandBuffer, sourceMatrices: MetalPerformanceShaders.MPSMatrix[], sourceOffsets: Swift.UnsafeMutablePointer<Swift.Int>, destinationMatrices: MetalPerformanceShaders.MPSMatrix[], destinationOffsets: Swift.UnsafeMutablePointer<Swift.Int>, recurrentInputState: MetalPerformanceShaders.MPSRNNRecurrentMatrixState, recurrentOutputStates: Foundation.NSMutableArray): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrices
     * @paramLabel destinationMatrices
     * @paramLabel recurrentInputState
     * @paramLabel recurrentOutputStates
     */
    encodeSequence(commandBuffer: Metal.MTLCommandBuffer, sourceMatrices: MetalPerformanceShaders.MPSMatrix[], destinationMatrices: MetalPerformanceShaders.MPSMatrix[], recurrentInputState: MetalPerformanceShaders.MPSRNNRecurrentMatrixState, recurrentOutputStates: Foundation.NSMutableArray): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceSequence
     * @paramLabel destinationForwardMatrices
     * @paramLabel destinationBackwardMatrices
     */
    encodeBidirectionalSequence(commandBuffer: Metal.MTLCommandBuffer, sourceSequence: MetalPerformanceShaders.MPSMatrix[], destinationForwardMatrices: MetalPerformanceShaders.MPSMatrix[], destinationBackwardMatrices: MetalPerformanceShaders.MPSMatrix[]): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSRNNMatrixInferenceLayer;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}