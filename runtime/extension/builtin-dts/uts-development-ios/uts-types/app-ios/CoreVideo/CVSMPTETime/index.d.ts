import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * A structure for holding an SMPTE time.
 */
export class CVSMPTETime{
    constructor();
    /**
     * @paramLabel subframes
     * @paramLabel subframeDivisor
     * @paramLabel counter
     * @paramLabel type
     * @paramLabel flags
     * @paramLabel hours
     * @paramLabel minutes
     * @paramLabel seconds
     * @paramLabel frames
     */
    constructor(subframes: Swift.Int16, subframeDivisor: Swift.Int16, counter: Swift.UInt32, type: Swift.UInt32, flags: Swift.UInt32, hours: Swift.Int16, minutes: Swift.Int16, seconds: Swift.Int16, frames: Swift.Int16);
}