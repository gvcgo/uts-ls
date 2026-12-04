import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A batch normalization kernel that operates on matrices.
 */
export class MPSMatrixBatchNormalization extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    sourceNumberOfFeatureVectors: Swift.Int
    sourceInputFeatureChannels: Swift.Int
    epsilon: Swift.Float
    computeStatistics: Swift.Bool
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
     * @paramLabel commandBuffer
     * @paramLabel inputMatrix
     * @paramLabel meanVector
     * @paramLabel varianceVector
     * @paramLabel gammaVector
     * @paramLabel betaVector
     * @paramLabel resultMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, meanVector: MetalPerformanceShaders.MPSVector, varianceVector: MetalPerformanceShaders.MPSVector, gammaVector: MetalPerformanceShaders.MPSVector, betaVector: MetalPerformanceShaders.MPSVector, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixBatchNormalization;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}