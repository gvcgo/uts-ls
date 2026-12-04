import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphOperation extends ObjectiveC.NSObject{
    inputTensors: MetalPerformanceShadersGraph.MPSGraphTensor[]
    outputTensors: MetalPerformanceShadersGraph.MPSGraphTensor[]
    controlDependencies: MetalPerformanceShadersGraph.MPSGraphOperation[]
    graph: MetalPerformanceShadersGraph.MPSGraph
    name: Swift.String
}