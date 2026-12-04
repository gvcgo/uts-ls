import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphCompilationDescriptor extends ObjectiveC.NSObject{
    disableTypeInference(): void;
    optimizationLevel: MetalPerformanceShadersGraph.MPSGraphOptimization
    optimizationProfile: MetalPerformanceShadersGraph.MPSGraphOptimizationProfile
    waitForCompilationCompletion: Swift.Bool
    compilationCompletionHandler: (param0: [MetalPerformanceShadersGraph.MPSGraphExecutable, Error])=> void
    dispatchQueue: Dispatch.DispatchQueue
    constructor();
}