export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * Errors returned by Metal when counter sampling.
 */
export class MTLCounterSampleBufferError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain used by Metal when returning counter sampling errors.
     */
    static errorDomain: Swift.String
    /**
     * The counter sampler ran out of memory.
     */
    static outOfMemory: Metal.MTLCounterSampleBufferError.Code
    /**
     * You passed in an invalid parameter when creating the counter sample buffer.
     */
    static invalid: Metal.MTLCounterSampleBufferError.Code
    /**
     * An internal error occurred.
     */
    static internal: Metal.MTLCounterSampleBufferError.Code
}