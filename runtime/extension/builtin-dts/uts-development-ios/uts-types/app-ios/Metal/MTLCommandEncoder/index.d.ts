import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An encoder that writes GPU commands into a command buffer.
 */
export interface MTLCommandEncoder<MTLCommandEncoder> extends NSObjectProtocol{
    /**
     * The Metal device from which the command encoder was created.
     */
    device: Metal.MTLDevice
    /**
     * A string that labels the command encoder.
     */
    label: Swift.String
    /**
     * Declares that all command generation from the encoder is completed.
     */
    endEncoding<MTLCommandEncoder>(): void;
    /**
     * Inserts a debug string into the captured frame data.
     * @paramLabel _
     */
    insertDebugSignpost<MTLCommandEncoder>(param1: Swift.String): void;
    /**
     * Pushes a specific string onto a stack of debug group strings for the command encoder.
     * @paramLabel _
     */
    pushDebugGroup<MTLCommandEncoder>(param1: Swift.String): void;
    /**
     * Pops the latest string off of a stack of debug group strings for the command encoder.
     */
    popDebugGroup<MTLCommandEncoder>(): void;
}