import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that specify convolution accumulator precision.
 */
export class MPSNNConvolutionAccumulatorPrecisionOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static half: MetalPerformanceShaders.MPSNNConvolutionAccumulatorPrecisionOption
    static float: MetalPerformanceShaders.MPSNNConvolutionAccumulatorPrecisionOption
}