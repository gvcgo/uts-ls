export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * An error that occurred when creating a binary shader archive.
 */
export class MTLBinaryArchiveError{
    _nsError: Foundation.NSError
    /**
     * Creates a binary archive error with an error code.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The current binary archive error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error code that represents the absence of any problems.
     */
    static none: Metal.MTLBinaryArchiveError.Code
    /**
     * An error code that indicates an app is using an invalid reference to an archive file, typically related to a URL.
     */
    static invalidFile: Metal.MTLBinaryArchiveError.Code
    /**
     * An error code that indicates a problem with a configuration, typically in a descriptor or an archive’s inability to add linked functions.
     */
    static unexpectedElement: Metal.MTLBinaryArchiveError.Code
    /**
     * An error code that indicates the archive’s inability to compile its contents, typically when serializing it to a URL.
     */
    static compilationFailure: Metal.MTLBinaryArchiveError.Code
    /**
     * An error code that indicates the Metal framework has an internal problem.
     */
    static internalError: Metal.MTLBinaryArchiveError.Code
}