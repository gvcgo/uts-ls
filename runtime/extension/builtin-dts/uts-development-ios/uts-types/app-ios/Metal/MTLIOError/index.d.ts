export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * The categories of errors for creating an input/output file handle.
 */
export class MTLIOError{
    _nsError: Foundation.NSError
    /**
     * Creates an input/output command queue error with an error code.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The current error domain for input/output command queues.
     */
    static errorDomain: Swift.String
    /**
     * An error that represents a problem with a file URL.
     */
    static urlInvalid: Metal.MTLIOError.Code
    /**
     * An error that represents a problem internal to the Metal framework.
     */
    static internal: Metal.MTLIOError.Code
}