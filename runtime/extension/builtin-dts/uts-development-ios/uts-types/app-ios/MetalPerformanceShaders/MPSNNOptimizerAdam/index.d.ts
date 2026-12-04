import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An optimization layer that performs an Adam pdate.
 */
export class MPSNNOptimizerAdam extends MetalPerformanceShaders.MPSNNOptimizer{
    beta1: Swift.Double
    beta2: Swift.Double
    epsilon: Swift.Float
    timeStep: Swift.Int
    /**
     * @paramLabel device
     * @paramLabel learningRate
     */
    constructor(device: Metal.MTLDevice, learningRate: Swift.Float);
    /**
     * @paramLabel device
     * @paramLabel beta1
     * @paramLabel beta2
     * @paramLabel epsilon
     * @paramLabel timeStep
     * @paramLabel optimizerDescriptor
     */
    constructor(device: Metal.MTLDevice, beta1: Swift.Double, beta2: Swift.Double, epsilon: Swift.Float, timeStep: Swift.Int, optimizerDescriptor: MetalPerformanceShaders.MPSNNOptimizerDescriptor);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientVector
     * @paramLabel inputValuesVector
     * @paramLabel inputMomentumVector
     * @paramLabel inputVelocityVector
     * @paramLabel resultValuesVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientVector: MetalPerformanceShaders.MPSVector, inputValuesVector: MetalPerformanceShaders.MPSVector, inputMomentumVector: MetalPerformanceShaders.MPSVector, inputVelocityVector: MetalPerformanceShaders.MPSVector, resultValuesVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientMatrix
     * @paramLabel inputValuesMatrix
     * @paramLabel inputMomentumMatrix
     * @paramLabel inputVelocityMatrix
     * @paramLabel resultValuesMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientMatrix: MetalPerformanceShaders.MPSMatrix, inputValuesMatrix: MetalPerformanceShaders.MPSMatrix, inputMomentumMatrix: MetalPerformanceShaders.MPSMatrix, inputVelocityMatrix: MetalPerformanceShaders.MPSMatrix, resultValuesMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientVector
     * @paramLabel inputValuesVector
     * @paramLabel inputMomentumVector
     * @paramLabel inputVelocityVector
     * @paramLabel maximumVelocityVector
     * @paramLabel resultValuesVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientVector: MetalPerformanceShaders.MPSVector, inputValuesVector: MetalPerformanceShaders.MPSVector, inputMomentumVector: MetalPerformanceShaders.MPSVector, inputVelocityVector: MetalPerformanceShaders.MPSVector, maximumVelocityVector: MetalPerformanceShaders.MPSVector, resultValuesVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientMatrix
     * @paramLabel inputValuesMatrix
     * @paramLabel inputMomentumMatrix
     * @paramLabel inputVelocityMatrix
     * @paramLabel maximumVelocityMatrix
     * @paramLabel resultValuesMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientMatrix: MetalPerformanceShaders.MPSMatrix, inputValuesMatrix: MetalPerformanceShaders.MPSMatrix, inputMomentumMatrix: MetalPerformanceShaders.MPSMatrix, inputVelocityMatrix: MetalPerformanceShaders.MPSMatrix, maximumVelocityMatrix: MetalPerformanceShaders.MPSMatrix, resultValuesMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel convolutionGradientState
     * @paramLabel convolutionSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, convolutionSourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel convolutionGradientState
     * @paramLabel convolutionSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel maximumVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, convolutionSourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], maximumVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel maximumVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], maximumVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationGradientState
     * @paramLabel batchNormalizationSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationGradientState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, batchNormalizationSourceState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationGradientState
     * @paramLabel batchNormalizationSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel inputVelocityVectors
     * @paramLabel maximumVelocityVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationGradientState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, batchNormalizationSourceState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], inputVelocityVectors: MetalPerformanceShaders.MPSVector[], maximumVelocityVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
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