import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that defines the front-facing or back-facing stencil operations of a depth and stencil state object.
 */
export class MTLStencilDescriptor extends ObjectiveC.NSObject{
    /**
     * The comparison that is performed between the masked reference value and a masked value in the stencil attachment.
     */
    stencilCompareFunction: Metal.MTLCompareFunction
    /**
     * The operation that is performed to update the values in the stencil attachment when the stencil test fails.
     */
    stencilFailureOperation: Metal.MTLStencilOperation
    /**
     * The operation that is performed to update the values in the stencil attachment when the stencil test passes, but the depth test fails.
     */
    depthFailureOperation: Metal.MTLStencilOperation
    /**
     * The operation that is performed to update the values in the stencil attachment when both the stencil test and the depth test pass.
     */
    depthStencilPassOperation: Metal.MTLStencilOperation
    /**
     * A bitmask that determines from which bits that stencil comparison tests can read.
     */
    readMask: Swift.UInt32
    /**
     * A bitmask that determines to which bits that stencil operations can write.
     */
    writeMask: Swift.UInt32
    constructor();
}