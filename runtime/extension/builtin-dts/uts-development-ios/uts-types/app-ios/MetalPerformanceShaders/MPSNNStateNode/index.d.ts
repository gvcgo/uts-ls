import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A placeholder node denoting the position in the graph of a state object.
 */
export class MPSNNStateNode extends ObjectiveC.NSObject{
    handle: MetalPerformanceShaders.MPSHandle
    exportFromGraph: Swift.Bool
    synchronizeResource: Swift.Bool
}