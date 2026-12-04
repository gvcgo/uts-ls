import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphLSTMDescriptor extends ObjectiveC.NSObject{
    reverse: Swift.Bool
    bidirectional: Swift.Bool
    produceCell: Swift.Bool
    training: Swift.Bool
    forgetGateLast: Swift.Bool
    inputGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    forgetGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    cellGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    outputGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    activation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    constructor();
}