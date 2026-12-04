import * as Swift from 'Swift';
import * as VideoToolbox from 'VideoToolbox';

/**
 * Flags to pass to a compression session.
 */
export class VTCompressionSessionOptionFlags{
    /**
     * Creates a flags structure with a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that indicates the last pass in a multi-pass compression session.
     */
    static beginFinalPass: VideoToolbox.VTCompressionSessionOptionFlags
}