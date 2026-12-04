import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * Information about the arguments of a compute function.
 */
export class MTLComputePipelineReflection extends ObjectiveC.NSObject{
    bindings: Metal.MTLBinding[]
    /**
     * An array of objects that describe the arguments of a compute function.
     */
    arguments: Metal.MTLArgument[]
    constructor();
}