import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * Informational flags that describe the status of a decode operation.
 */
export class VTDecodeInfoFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static asynchronous: VideoToolbox.VTDecodeInfoFlags
    static frameDropped: VideoToolbox.VTDecodeInfoFlags
    static imageBufferModifiable: VideoToolbox.VTDecodeInfoFlags
}