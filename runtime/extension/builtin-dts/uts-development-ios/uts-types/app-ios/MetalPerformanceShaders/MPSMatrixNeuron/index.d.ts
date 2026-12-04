import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A neuron activation kernel that operates on matrices.
 */
export class MPSMatrixNeuron extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    sourceNumberOfFeatureVectors: Swift.Int
    sourceInputFeatureChannels: Swift.Int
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
     * @paramLabel _
     */
    setNeuronToPReLUWithParametersA(param1: Foundation.Data): void;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputMatrix
     * @paramLabel biasVector
     * @paramLabel resultMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, biasVector: MetalPerformanceShaders.MPSVector, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixNeuron;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}