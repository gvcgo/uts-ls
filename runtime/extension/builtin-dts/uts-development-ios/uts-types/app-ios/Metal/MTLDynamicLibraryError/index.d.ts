export * from "./Code"

import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';

/**
 * Errors when compiling dynamic libraries.
 */
export class MTLDynamicLibraryError{
    _nsError: Foundation.NSError
    /**
     * Creates a dynamic library error with an error code.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The current dynamic library error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error code that represents the absence of any problems.
     */
    static none: Metal.MTLDynamicLibraryError.Code
    /**
     * An error code that indicates an app is using an invalid reference to a library file, typically related to a URL.
     */
    static invalidFile: Metal.MTLDynamicLibraryError.Code
    /**
     * An error code that indicates Metal couldn’t compile a dynamic library.
     */
    static compilationFailure: Metal.MTLDynamicLibraryError.Code
    /**
     * An error code that indicates Metal couldn’t resolve the installation name for a new dynamic library.
     */
    static unresolvedInstallName: Metal.MTLDynamicLibraryError.Code
    /**
     * An error code that indicates a dynamic library couldn’t link to other dynamic libraries.
     */
    static dependencyLoadFailure: Metal.MTLDynamicLibraryError.Code
    /**
     * An error code that indicates the GPU device doesn’t support dynamic libraries.
     */
    static unsupported: Metal.MTLDynamicLibraryError.Code
}