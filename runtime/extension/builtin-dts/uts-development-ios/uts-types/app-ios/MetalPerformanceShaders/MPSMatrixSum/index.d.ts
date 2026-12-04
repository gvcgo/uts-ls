import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel for performing a pointwise summation of a matrix.
 */
export class MPSMatrixSum extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     * @paramLabel count
     * @paramLabel rows
     * @paramLabel columns
     * @paramLabel transpose
     */
    constructor(device: Metal.MTLDevice, count: Swift.Int, rows: Swift.Int, columns: Swift.Int, transpose: Swift.Bool);
    rows: Swift.Int
    columns: Swift.Int
    count: Swift.Int
    transpose: Swift.Bool
    resultMatrixOrigin: Metal.MTLOrigin
    /**
     * @paramLabel _
     * @paramLabel parameterA
     * @paramLabel parameterB
     * @paramLabel parameterC
     */
    setNeuronType(param1: MetalPerformanceShaders.MPSCNNNeuronType, parameterA: Swift.Float, parameterB: Swift.Float, parameterC: Swift.Float): void;
    neuronType(): MetalPerformanceShaders.MPSCNNNeuronType;
    neuronParameterA: Swift.Float
    neuronParameterB: Swift.Float
    neuronParameterC: Swift.Float
    /**
     * @paramLabel to
     * @paramLabel sourceMatrices
     * @paramLabel resultMatrix
     * @paramLabel scale
     * @paramLabel offsetVector
     * @paramLabel biasVector
     * @paramLabel start
     */
    encode(to: Metal.MTLCommandBuffer, sourceMatrices: MetalPerformanceShaders.MPSMatrix[], resultMatrix: MetalPerformanceShaders.MPSMatrix, scale: MetalPerformanceShaders.MPSVector, offsetVector: MetalPerformanceShaders.MPSVector, biasVector: MetalPerformanceShaders.MPSVector, start: Swift.Int): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}