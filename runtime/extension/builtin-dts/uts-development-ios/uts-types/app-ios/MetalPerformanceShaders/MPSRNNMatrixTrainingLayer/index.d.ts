import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A layer for training recurrent neural networks on Metal Performance Shaders matrices.
 */
export class MPSRNNMatrixTrainingLayer extends MetalPerformanceShaders.MPSKernel{
    inputFeatureChannels: Swift.Int
    outputFeatureChannels: Swift.Int
    storeAllIntermediateStates: Swift.Bool
    recurrentOutputIsTemporary: Swift.Bool
    trainingStateIsTemporary: Swift.Bool
    accumulateWeightGradients: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel rnnDescriptor
     * @paramLabel trainableWeights
     */
    constructor(device: Metal.MTLDevice, rnnDescriptor: MetalPerformanceShaders.MPSRNNDescriptor, trainableWeights: Foundation.NSMutableArray);
    /**
     * @paramLabel _
     * @paramLabel dataType
     */
    createWeightGradientMatrices(param1: Foundation.NSMutableArray, dataType: MetalPerformanceShaders.MPSDataType): void;
    /**
     * @paramLabel _
     * @paramLabel dataType
     * @paramLabel commandBuffer
     */
    createTemporaryWeightGradientMatrices(param1: Foundation.NSMutableArray, dataType: MetalPerformanceShaders.MPSDataType, commandBuffer: Metal.MTLCommandBuffer): void;
    /**
     * @paramLabel _
     */
    createWeightMatrices(param1: Foundation.NSMutableArray): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel weights
     * @paramLabel matrixId
     * @paramLabel matrix
     * @paramLabel copyFromWeightsToMatrix
     * @paramLabel matrixOffset
     */
    encodeCopyWeights(commandBuffer: Metal.MTLCommandBuffer, weights: MetalPerformanceShaders.MPSMatrix[], matrixId: MetalPerformanceShaders.MPSRNNMatrixId, matrix: MetalPerformanceShaders.MPSMatrix, copyFromWeightsToMatrix: Swift.Bool, matrixOffset: Metal.MTLOrigin): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrices
     * @paramLabel sourceOffsets
     * @paramLabel destinationMatrices
     * @paramLabel destinationOffsets
     * @paramLabel trainingStates
     * @paramLabel recurrentInputState
     * @paramLabel recurrentOutputStates
     * @paramLabel weights
     */
    encodeForwardSequence(commandBuffer: Metal.MTLCommandBuffer, sourceMatrices: MetalPerformanceShaders.MPSMatrix[], sourceOffsets: Swift.UnsafeMutablePointer<Swift.Int>, destinationMatrices: MetalPerformanceShaders.MPSMatrix[], destinationOffsets: Swift.UnsafeMutablePointer<Swift.Int>, trainingStates: Foundation.NSMutableArray, recurrentInputState: MetalPerformanceShaders.MPSRNNRecurrentMatrixState, recurrentOutputStates: Foundation.NSMutableArray, weights: MetalPerformanceShaders.MPSMatrix[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrices
     * @paramLabel destinationMatrices
     * @paramLabel trainingStates
     * @paramLabel weights
     */
    encodeForwardSequence(commandBuffer: Metal.MTLCommandBuffer, sourceMatrices: MetalPerformanceShaders.MPSMatrix[], destinationMatrices: MetalPerformanceShaders.MPSMatrix[], trainingStates: Foundation.NSMutableArray, weights: MetalPerformanceShaders.MPSMatrix[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel forwardSources
     * @paramLabel forwardSourceOffsets
     * @paramLabel sourceGradients
     * @paramLabel sourceOffsets
     * @paramLabel destinationGradients
     * @paramLabel destinationOffsets
     * @paramLabel weightGradients
     * @paramLabel trainingStates
     * @paramLabel recurrentInputState
     * @paramLabel recurrentOutputStates
     * @paramLabel weights
     */
    encodeGradientSequence(commandBuffer: Metal.MTLCommandBuffer, forwardSources: MetalPerformanceShaders.MPSMatrix[], forwardSourceOffsets: Swift.UnsafeMutablePointer<Swift.Int>, sourceGradients: MetalPerformanceShaders.MPSMatrix[], sourceOffsets: Swift.UnsafeMutablePointer<Swift.Int>, destinationGradients: MetalPerformanceShaders.MPSMatrix[], destinationOffsets: Swift.UnsafeMutablePointer<Swift.Int>, weightGradients: MetalPerformanceShaders.MPSMatrix[], trainingStates: MetalPerformanceShaders.MPSRNNMatrixTrainingState[], recurrentInputState: MetalPerformanceShaders.MPSRNNRecurrentMatrixState, recurrentOutputStates: Foundation.NSMutableArray, weights: MetalPerformanceShaders.MPSMatrix[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel forwardSources
     * @paramLabel sourceGradients
     * @paramLabel destinationGradients
     * @paramLabel weightGradients
     * @paramLabel trainingStates
     * @paramLabel weights
     */
    encodeGradientSequence(commandBuffer: Metal.MTLCommandBuffer, forwardSources: MetalPerformanceShaders.MPSMatrix[], sourceGradients: MetalPerformanceShaders.MPSMatrix[], destinationGradients: MetalPerformanceShaders.MPSMatrix[], weightGradients: MetalPerformanceShaders.MPSMatrix[], trainingStates: MetalPerformanceShaders.MPSRNNMatrixTrainingState[], weights: MetalPerformanceShaders.MPSMatrix[]): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSRNNMatrixTrainingLayer;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}