import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object you use to synchronize access to Metal resources across multiple CPUs, GPUs, and processes.
 */
export interface MTLSharedEvent<MTLSharedEvent> extends MTLEvent, NSObjectProtocol{
    /**
     * Schedules a notification handler to be called after the shareable event’s signal value equals or exceeds a given value.
     * @paramLabel _
     * @paramLabel atValue
     * @paramLabel block
     */
    notify<MTLSharedEvent>(param1: Metal.MTLSharedEventListener, atValue: Swift.UInt64, block: (param0: [Metal.MTLSharedEvent, Swift.UInt64])=> void): void;
    /**
     * Creates a new shareable event handle.
     */
    makeSharedEventHandle<MTLSharedEvent>(): Metal.MTLSharedEventHandle;
    /**
     * The current signal value for the shareable event.
     */
    signaledValue: Swift.UInt64
}