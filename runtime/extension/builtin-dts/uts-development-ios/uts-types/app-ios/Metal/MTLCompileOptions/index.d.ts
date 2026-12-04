import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * Compilation settings for a Metal shader library.
 */
export class MTLCompileOptions extends ObjectiveC.NSObject{
    /**
     * A list of preprocessor macros to apply when compiling the library source.
     */
    preprocessorMacros: 
    /**
     * A Boolean value that indicates whether the compiler can perform optimizations for floating-point arithmetic that may violate the IEEE 754 standard.
     */
    fastMathEnabled: Swift.Bool
    /**
     * The language version used to interpret the library source code.
     */
    languageVersion: Metal.MTLLanguageVersion
    /**
     * The kind of library to create.
     */
    libraryType: Metal.MTLLibraryType
    /**
     * For a dynamic library, the name to use when installing the library.
     */
    installName: Swift.String
    /**
     * An array of dynamic libraries the Metal compiler links against.
     */
    libraries: Metal.MTLDynamicLibrary[]
    /**
     * A Boolean value that indicates whether the compiler should compile vertex shaders conservatively to generate consistent position calculations.
     */
    preserveInvariance: Swift.Bool
    /**
     * An option that tells the compiler what to prioritize when it compiles Metal shader code.
     */
    optimizationLevel: Metal.MTLLibraryOptimizationLevel
    constructor();
}