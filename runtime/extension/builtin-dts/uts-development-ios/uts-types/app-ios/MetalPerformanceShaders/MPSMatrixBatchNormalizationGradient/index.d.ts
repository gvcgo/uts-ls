import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A batch normalization gradient kernel that operates on matrices.
 */
export class MPSMatrixBatchNormalizationGradient extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    sourceNumberOfFeatureVectors: Swift.Int
    sourceInputFeatureChannels: Swift.Int
    epsilon: Swift.Float
    /**
     * @paramLabel _
     * @paramLabel parameterA
     * @paramLabel parameterB
     * @paramLabel parameterC
     */
    setNeuronType(param1: MetalPerformanceShaders.MPSCNNNeuronType, parameterA: Swift.Float, parameterB: Swift.Float, parameterC: Swift.Float): void;
    neuronType(): MetalPerformanceShaders.MPSCNNNeuronType;
    neuronParameterA(): Swift.Float;
    neuronParameterB(): Swift.Float;
    neuronParameterC(): Swift.Float;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel gradientMatrix
     * @paramLabel inputMatrix
     * @paramLabel mean
     * @paramLabel varianceVector
     * @paramLabel gammaVector
     * @paramLabel betaVector
     * @paramLabel resultGradientForDataMatrix
     * @paramLabel resultGradientForGammaVector
     * @paramLabel resultGradientForBetaVector
     */
    encode(to: Metal.MTLCommandBuffer, gradientMatrix: MetalPerformanceShaders.MPSMatrix, inputMatrix: MetalPerformanceShaders.MPSMatrix, mean: MetalPerformanceShaders.MPSVector, varianceVector: MetalPerformanceShaders.MPSVector, gammaVector: MetalPerformanceShaders.MPSVector, betaVector: MetalPerformanceShaders.MPSVector, resultGradientForDataMatrix: MetalPerformanceShaders.MPSMatrix, resultGradientForGammaVector: MetalPerformanceShaders.MPSVector, resultGradientForBetaVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixBatchNormalizationGradient;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}