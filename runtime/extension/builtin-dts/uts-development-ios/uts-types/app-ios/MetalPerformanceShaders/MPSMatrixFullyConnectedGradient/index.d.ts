import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A kernel for applying a fully gradient connected neural network layer.
 */
export class MPSMatrixFullyConnectedGradient extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    sourceNumberOfFeatureVectors: Swift.Int
    sourceOutputFeatureChannels: Swift.Int
    sourceInputFeatureChannels: Swift.Int
    alpha: Swift.Double
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel gradientMatrix
     * @paramLabel weightMatrix
     * @paramLabel resultGradientForDataMatrix
     */
    encodeForData(to: Metal.MTLCommandBuffer, gradientMatrix: MetalPerformanceShaders.MPSMatrix, weightMatrix: MetalPerformanceShaders.MPSMatrix, resultGradientForDataMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel to
     * @paramLabel gradientMatrix
     * @paramLabel inputMatrix
     * @paramLabel resultGradientForWeightMatrix
     * @paramLabel resultGradientForBiasVector
     */
    encodeForWeightsAndBias(to: Metal.MTLCommandBuffer, gradientMatrix: MetalPerformanceShaders.MPSMatrix, inputMatrix: MetalPerformanceShaders.MPSMatrix, resultGradientForWeightMatrix: MetalPerformanceShaders.MPSMatrix, resultGradientForBiasVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixFullyConnectedGradient;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}