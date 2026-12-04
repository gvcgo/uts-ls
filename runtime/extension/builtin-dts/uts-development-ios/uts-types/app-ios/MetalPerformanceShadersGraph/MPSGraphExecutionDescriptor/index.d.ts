import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as Swift from 'Swift';

export class MPSGraphExecutionDescriptor extends ObjectiveC.NSObject{
    scheduledHandler: (param0: [, Error])=> void
    completionHandler: (param0: [, Error])=> void
    waitUntilCompleted: Swift.Bool
    compilationDescriptor: MetalPerformanceShadersGraph.MPSGraphCompilationDescriptor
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