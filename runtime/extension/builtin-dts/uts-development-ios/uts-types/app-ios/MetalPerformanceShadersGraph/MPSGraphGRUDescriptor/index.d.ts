import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphGRUDescriptor extends ObjectiveC.NSObject{
    reverse: Swift.Bool
    bidirectional: Swift.Bool
    training: Swift.Bool
    resetGateFirst: Swift.Bool
    resetAfter: Swift.Bool
    flipZ: Swift.Bool
    updateGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    resetGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    outputGateActivation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    constructor();
}