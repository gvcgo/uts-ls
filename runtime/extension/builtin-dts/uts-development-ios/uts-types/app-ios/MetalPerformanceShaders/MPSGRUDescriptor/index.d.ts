import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A description of a gated recurrent unit block or layer.
 */
export class MPSGRUDescriptor extends MetalPerformanceShaders.MPSRNNDescriptor{
    inputGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    inputGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    recurrentGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    recurrentGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateInputGateWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    gatePnormValue: Swift.Float
    flipOutputGates: Swift.Bool
    /**
     * @paramLabel withInputFeatureChannels
     * @paramLabel outputFeatureChannels
     */
    static createGRUDescriptor(withInputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int): MPSGRUDescriptor;
    constructor();
}