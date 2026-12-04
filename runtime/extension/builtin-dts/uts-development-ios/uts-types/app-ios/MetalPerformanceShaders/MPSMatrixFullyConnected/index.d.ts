import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A kernel for applying a fully connected neural network layer.
 */
export class MPSMatrixFullyConnected extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    sourceNumberOfFeatureVectors: Swift.Int
    sourceInputFeatureChannels: Swift.Int
    sourceOutputFeatureChannels: Swift.Int
    alpha: Swift.Double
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
     * @paramLabel weightMatrix
     * @paramLabel biasVector
     * @paramLabel resultMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, weightMatrix: MetalPerformanceShaders.MPSMatrix, biasVector: MetalPerformanceShaders.MPSVector, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixFullyConnected;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}