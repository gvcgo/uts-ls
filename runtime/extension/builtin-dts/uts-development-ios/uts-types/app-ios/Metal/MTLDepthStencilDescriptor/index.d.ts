import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that configures new 
 objects.
 */
export class MTLDepthStencilDescriptor extends ObjectiveC.NSObject{
    /**
     * The comparison that is performed between a fragment’s depth value and the depth value in the attachment, which determines whether to discard the fragment.
     */
    depthCompareFunction: Metal.MTLCompareFunction
    /**
     * A Boolean value that indicates whether depth values can be written to the depth attachment.
     */
    isDepthWriteEnabled: Swift.Bool
    /**
     * The stencil descriptor for front-facing primitives.
     */
    frontFaceStencil: Metal.MTLStencilDescriptor
    /**
     * The stencil descriptor for back-facing primitives.
     */
    backFaceStencil: Metal.MTLStencilDescriptor
    /**
     * A string that identifies this object.
     */
    label: Swift.String
    constructor();
}