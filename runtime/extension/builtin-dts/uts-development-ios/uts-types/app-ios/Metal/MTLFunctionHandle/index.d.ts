import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object representing a function that you can add to a visible function table.
 */
export interface MTLFunctionHandle<MTLFunctionHandle> extends NSObjectProtocol{
    /**
     * The shader function’s type.
     */
    functionType: Metal.MTLFunctionType
    /**
     * The function’s name.
     */
    name: Swift.String
    /**
     * The device object that created the shader function.
     */
    device: Metal.MTLDevice
}