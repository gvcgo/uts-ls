import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * The flags to pass to 
 and 
.
 */
export class CVPixelBufferLockFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    /**
     * A read-only buffer.
     */
    static readOnly: CoreVideo.CVPixelBufferLockFlags
}