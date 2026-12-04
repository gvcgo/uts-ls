import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient neuron activation kernel that operates on matrices.
 */
export class MPSMatrixNeuronGradient extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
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
     * @paramLabel to
     * @paramLabel gradientMatrix
     * @paramLabel inputMatrix
     * @paramLabel biasVector
     * @paramLabel resultGradientForDataMatrix
     * @paramLabel resultGradientForBiasVector
     */
    encode(to: Metal.MTLCommandBuffer, gradientMatrix: MetalPerformanceShaders.MPSMatrix, inputMatrix: MetalPerformanceShaders.MPSMatrix, biasVector: MetalPerformanceShaders.MPSVector, resultGradientForDataMatrix: MetalPerformanceShaders.MPSMatrix, resultGradientForBiasVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixNeuronGradient;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}