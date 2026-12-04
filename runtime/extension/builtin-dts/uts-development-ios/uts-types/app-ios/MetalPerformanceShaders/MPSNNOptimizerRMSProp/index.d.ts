import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An optimization layer that performs a root mean square propagation update.
 */
export class MPSNNOptimizerRMSProp extends MetalPerformanceShaders.MPSNNOptimizer{
    decay: Swift.Double
    epsilon: Swift.Float
    /**
     * @paramLabel device
     * @paramLabel learningRate
     */
    constructor(device: Metal.MTLDevice, learningRate: Swift.Float);
    /**
     * @paramLabel device
     * @paramLabel decay
     * @paramLabel epsilon
     * @paramLabel optimizerDescriptor
     */
    constructor(device: Metal.MTLDevice, decay: Swift.Double, epsilon: Swift.Float, optimizerDescriptor: MetalPerformanceShaders.MPSNNOptimizerDescriptor);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientVector
     * @paramLabel inputValuesVector
     * @paramLabel inputSumOfSquaresVector
     * @paramLabel resultValuesVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientVector: MetalPerformanceShaders.MPSVector, inputValuesVector: MetalPerformanceShaders.MPSVector, inputSumOfSquaresVector: MetalPerformanceShaders.MPSVector, resultValuesVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientMatrix
     * @paramLabel inputValuesMatrix
     * @paramLabel inputSumOfSquaresMatrix
     * @paramLabel resultValuesMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientMatrix: MetalPerformanceShaders.MPSMatrix, inputValuesMatrix: MetalPerformanceShaders.MPSMatrix, inputSumOfSquaresMatrix: MetalPerformanceShaders.MPSMatrix, resultValuesMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel convolutionGradientState
     * @paramLabel convolutionSourceState
     * @paramLabel inputSumOfSquaresVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, convolutionSourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState, inputSumOfSquaresVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationState
     * @paramLabel inputSumOfSquaresVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputSumOfSquaresVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationGradientState
     * @paramLabel batchNormalizationSourceState
     * @paramLabel inputSumOfSquaresVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationGradientState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, batchNormalizationSourceState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputSumOfSquaresVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    constructor();
}