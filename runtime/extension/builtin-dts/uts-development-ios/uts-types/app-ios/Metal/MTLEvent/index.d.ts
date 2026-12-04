import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object you use to synchronize access to Metal resources.
 */
export interface MTLEvent<MTLEvent> extends NSObjectProtocol{
    /**
     * The device object that created the event.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the event.
     */
    label: Swift.String
}