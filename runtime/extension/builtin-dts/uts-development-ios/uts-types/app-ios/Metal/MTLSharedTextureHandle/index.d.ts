import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A texture handle that can be shared across process address space boundaries.
 */
export class MTLSharedTextureHandle extends ObjectiveC.NSObject{
    /**
     * The device object that created the texture.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the texture.
     */
    label: Swift.String
    constructor();
}