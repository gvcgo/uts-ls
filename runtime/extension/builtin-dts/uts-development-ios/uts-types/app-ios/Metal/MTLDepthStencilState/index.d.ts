import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A depth and stencil state object that specifies the depth and stencil configuration and operations used in a render pass.
 */
export interface MTLDepthStencilState<MTLDepthStencilState> extends NSObjectProtocol{
    /**
     * A string that identifies this object.
     */
    label: Swift.String
    /**
     * The device from which this state object was created.  
     */
    device: Metal.MTLDevice
}