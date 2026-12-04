import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * An optimization layer that performs a gradient descent with an optional momentum update.
 */
export class MPSNNOptimizerStochasticGradientDescent extends MetalPerformanceShaders.MPSNNOptimizer{
    momentumScale: Swift.Float
    useNesterovMomentum: Swift.Bool
    useNestrovMomentum: Swift.Bool
    /**
     * @paramLabel device
     * @paramLabel learningRate
     */
    constructor(device: Metal.MTLDevice, learningRate: Swift.Float);
    /**
     * @paramLabel device
     * @paramLabel momentumScale
     * @paramLabel useNesterovMomentum
     * @paramLabel optimizerDescriptor
     */
    constructor(device: Metal.MTLDevice, momentumScale: Swift.Float, useNesterovMomentum: Swift.Bool, optimizerDescriptor: MetalPerformanceShaders.MPSNNOptimizerDescriptor);
    /**
     * @paramLabel device
     * @paramLabel momentumScale
     * @paramLabel useNestrovMomentum
     * @paramLabel optimizerDescriptor
     */
    constructor(device: Metal.MTLDevice, momentumScale: Swift.Float, useNestrovMomentum: Swift.Bool, optimizerDescriptor: MetalPerformanceShaders.MPSNNOptimizerDescriptor);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientVector
     * @paramLabel inputValuesVector
     * @paramLabel inputMomentumVector
     * @paramLabel resultValuesVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientVector: MetalPerformanceShaders.MPSVector, inputValuesVector: MetalPerformanceShaders.MPSVector, inputMomentumVector: MetalPerformanceShaders.MPSVector, resultValuesVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputGradientMatrix
     * @paramLabel inputValuesMatrix
     * @paramLabel inputMomentumMatrix
     * @paramLabel resultValuesMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputGradientMatrix: MetalPerformanceShaders.MPSMatrix, inputValuesMatrix: MetalPerformanceShaders.MPSMatrix, inputMomentumMatrix: MetalPerformanceShaders.MPSMatrix, resultValuesMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel convolutionGradientState
     * @paramLabel convolutionSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, convolutionGradientState: MetalPerformanceShaders.MPSCNNConvolutionGradientState, convolutionSourceState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNConvolutionWeightsAndBiasesState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationState
     * @paramLabel inputMomentumVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel batchNormalizationGradientState
     * @paramLabel batchNormalizationSourceState
     * @paramLabel inputMomentumVectors
     * @paramLabel resultState
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, batchNormalizationGradientState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, batchNormalizationSourceState: MetalPerformanceShaders.MPSCNNBatchNormalizationState, inputMomentumVectors: MetalPerformanceShaders.MPSVector[], resultState: MetalPerformanceShaders.MPSCNNNormalizationGammaAndBetaState): void;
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