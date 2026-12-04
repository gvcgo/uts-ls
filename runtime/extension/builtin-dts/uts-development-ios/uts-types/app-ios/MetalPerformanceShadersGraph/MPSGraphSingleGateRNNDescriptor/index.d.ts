import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphSingleGateRNNDescriptor extends ObjectiveC.NSObject{
    reverse: Swift.Bool
    bidirectional: Swift.Bool
    training: Swift.Bool
    activation: MetalPerformanceShadersGraph.MPSGraphRNNActivation
    constructor();
}