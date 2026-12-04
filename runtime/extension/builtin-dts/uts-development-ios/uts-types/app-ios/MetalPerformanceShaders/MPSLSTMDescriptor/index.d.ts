import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of a long short-term memory block or layer.
 */
export class MPSLSTMDescriptor extends MetalPerformanceShaders.MPSRNNDescriptor{
    memoryWeightsAreDiagonal: Swift.Bool
    inputGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    inputGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    inputGateMemoryWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    forgetGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    forgetGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    forgetGateMemoryWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    outputGateMemoryWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    cellGateInputWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    cellGateRecurrentWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    cellGateMemoryWeights: MetalPerformanceShaders.MPSCNNConvolutionDataSource
    cellToOutputNeuronType: MetalPerformanceShaders.MPSCNNNeuronType
    cellToOutputNeuronParamA: Swift.Float
    cellToOutputNeuronParamB: Swift.Float
    cellToOutputNeuronParamC: Swift.Float
    /**
     * @paramLabel withInputFeatureChannels
     * @paramLabel outputFeatureChannels
     */
    static createLSTMDescriptor(withInputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int): MPSLSTMDescriptor;
    constructor();
}