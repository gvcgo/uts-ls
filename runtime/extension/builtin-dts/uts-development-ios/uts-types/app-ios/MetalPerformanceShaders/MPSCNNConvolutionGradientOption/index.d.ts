import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that control which gradient to compute during backward propagation.
 */
export class MPSCNNConvolutionGradientOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static gradientWithData: MetalPerformanceShaders.MPSCNNConvolutionGradientOption
    static gradientWithWeightsAndBias: MetalPerformanceShaders.MPSCNNConvolutionGradientOption
    static all: MetalPerformanceShaders.MPSCNNConvolutionGradientOption
}