import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A description of a simple recurrent block or layer.
 */
export class MPSRNNSingleGateDescriptor extends MetalPerformanceShaders.MPSRNNDescriptor{
    inputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    recurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    /**
     * @paramLabel withInputFeatureChannels
     * @paramLabel outputFeatureChannels
     */
    static createRNNSingleGateDescriptor(withInputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int): MPSRNNSingleGateDescriptor;
    constructor();
}