import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * File type profiles for streaming formats.
 */
export class AVFileTypeProfile{
    /**
     * Creates a file type profile from its raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A file type profile for Apple HTTP Live Streaming.
     */
    static mpeg4AppleHLS: AVFoundation.AVFileTypeProfile
    /**
     * A file type profile that complies with the Common Media Application Format (CMAF).
     */
    static mpeg4CMAFCompliant: AVFoundation.AVFileTypeProfile
}