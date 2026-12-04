import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A collection of Metal shader functions.
 */
export interface MTLLibrary<MTLLibrary> extends NSObjectProtocol{
    /**
     * A string that identifies the library.
     */
    label: Swift.String
    /**
     * The Metal device object that created the library.
     */
    device: Metal.MTLDevice
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel name
     */
    makeFunction<MTLLibrary>(name: Swift.String): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel name
     * @paramLabel constantValues
     */
    makeFunction<MTLLibrary>(name: Swift.String, constantValues: Metal.MTLFunctionConstantValues): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel name
     * @paramLabel constantValues
     * @paramLabel completionHandler
     */
    makeFunction<MTLLibrary>(name: Swift.String, constantValues: Metal.MTLFunctionConstantValues, completionHandler: (param0: [Metal.MTLFunction, Error])=> void): void;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel name
     * @paramLabel constantValues
     */
    makeFunction<MTLLibrary>(name: Swift.String, constantValues: Metal.MTLFunctionConstantValues): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel descriptor
     * @paramLabel completionHandler
     */
    makeFunction<MTLLibrary>(descriptor: Metal.MTLFunctionDescriptor, completionHandler: (param0: [Metal.MTLFunction, Error])=> void): void;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel descriptor
     */
    makeFunction<MTLLibrary>(descriptor: Metal.MTLFunctionDescriptor): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a shader function, using the specified descriptor.
     * @paramLabel descriptor
     */
    makeFunction<MTLLibrary>(descriptor: Metal.MTLFunctionDescriptor): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a ray-tracing intersection function, using the specified descriptor.
     * @paramLabel descriptor
     * @paramLabel completionHandler
     */
    makeIntersectionFunction<MTLLibrary>(descriptor: Metal.MTLIntersectionFunctionDescriptor, completionHandler: (param0: [Metal.MTLFunction, Error])=> void): void;
    /**
     * Synchronously creates an object representing a ray-tracing intersection function, using the specified descriptor.
     * @paramLabel descriptor
     */
    makeIntersectionFunction<MTLLibrary>(descriptor: Metal.MTLIntersectionFunctionDescriptor): Metal.MTLFunction;
    /**
     * Synchronously creates an object representing a ray-tracing intersection function, using the specified descriptor.
     * @paramLabel descriptor
     */
    makeIntersectionFunction<MTLLibrary>(descriptor: Metal.MTLIntersectionFunctionDescriptor): Metal.MTLFunction;
    /**
     * The names of all public functions in the library.
     */
    functionNames: Swift.String[]
    /**
     * The library’s basic type.
     */
    type: Metal.MTLLibraryType
    /**
     * The installation name for a dynamic library.
     */
    installName: Swift.String
}