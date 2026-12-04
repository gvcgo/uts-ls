import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphExecutableExecutionDescriptor extends ObjectiveC.NSObject{
    scheduledHandler: (param0: [MetalPerformanceShadersGraph.MPSGraphTensorData[], Error])=> void
    completionHandler: (param0: [MetalPerformanceShadersGraph.MPSGraphTensorData[], Error])=> void
    waitUntilCompleted: Swift.Bool
    /**
     * @paramLabel for
     * @paramLabel value
     */
    wait(_for: Metal.MTLSharedEvent, value: Swift.UInt64): void;
    /**
     * @paramLabel _
     * @paramLabel atExecutionEvent
     * @paramLabel value
     */
    signal(param1: Metal.MTLSharedEvent, atExecutionEvent: MetalPerformanceShadersGraph.MPSGraphExecutionStage, value: Swift.UInt64): void;
    constructor();
}