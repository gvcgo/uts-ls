export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * Errors returned by Metal for library errors.
 */
export class MTLLibraryError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain used by Metal when returning library or function creation errors.
     */
    static errorDomain: Swift.String
    /**
     * Metal couldn’t support the requested action.
     */
    static unsupported: Metal.MTLLibraryError.Code
    /**
     * The action caused an internal error.
     */
    static internal: Metal.MTLLibraryError.Code
    /**
     * The library or function failed to compile.
     */
    static compileFailure: Metal.MTLLibraryError.Code
    /**
     * The library or function compiled successfully but generated warnings.
     */
    static compileWarning: Metal.MTLLibraryError.Code
    /**
     * Metal couldn’t find the specified Metal function.
     */
    static functionNotFound: Metal.MTLLibraryError.Code
    /**
     * Metal couldn’t find the Metal source file.
     */
    static fileNotFound: Metal.MTLLibraryError.Code
}