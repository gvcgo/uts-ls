import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * Flags to pass to when flushing the pool.
 */
export class CVPixelBufferPoolFlushFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt64);
    rawValue: Swift.UInt64
    static excessBuffers: CoreVideo.CVPixelBufferPoolFlushFlags
}