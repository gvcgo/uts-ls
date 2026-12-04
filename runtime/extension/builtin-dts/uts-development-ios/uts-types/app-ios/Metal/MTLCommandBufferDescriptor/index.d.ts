import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A configuration for a new command buffer.
 */
export class MTLCommandBufferDescriptor extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the command buffer retains references to resources.
     */
    retainedReferences: Swift.Bool
    /**
     * The error reporting mechanisms to use when errors occur during command execution.
     */
    errorOptions: Metal.MTLCommandBufferErrorOption
    constructor();
}