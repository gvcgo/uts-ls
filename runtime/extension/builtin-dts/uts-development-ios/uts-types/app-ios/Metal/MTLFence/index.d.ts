import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that can capture, track, and manage resource dependencies across command encoders.
 */
export interface MTLFence<MTLFence> extends NSObjectProtocol{
    /**
     * The device object that created the fence.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the fence.
     */
    label: Swift.String
}