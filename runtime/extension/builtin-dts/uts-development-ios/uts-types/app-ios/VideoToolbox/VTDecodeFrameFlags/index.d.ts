import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * Flags to pass to a decompression session and the video decoder.
 */
export class VTDecodeFrameFlags{
    /**
     * Creates a flags structure with a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static _EnableAsynchronousDecompression: VideoToolbox.VTDecodeFrameFlags
    static _DoNotOutputFrame: VideoToolbox.VTDecodeFrameFlags
    static _1xRealTimePlayback: VideoToolbox.VTDecodeFrameFlags
    static _EnableTemporalProcessing: VideoToolbox.VTDecodeFrameFlags
}