import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that defines custom boundaries for a GPU frame capture.
 */
export interface MTLCaptureScope<MTLCaptureScope> extends NSObjectProtocol{
    /**
     * Tells Metal to begin recording command information.
     */
    begin<MTLCaptureScope>(): void;
    /**
     * Tells Metal to stop recording command information.
     */
    end<MTLCaptureScope>(): void;
    /**
     * A string that identifies the capture scope.
     */
    label: Swift.String
    /**
     * The device object from which you created the capture scope. 
     */
    device: Metal.MTLDevice
    /**
     * The command queue that this capture scope uses to limit which commands are recorded. 
     */
    commandQueue: Metal.MTLCommandQueue
}