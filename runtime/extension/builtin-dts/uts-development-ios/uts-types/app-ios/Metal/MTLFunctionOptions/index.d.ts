import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options that define how Metal creates the function object.
 */
export class MTLFunctionOptions{
    /**
     * Creates a new function options structure from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that tells Metal to compile the function to a binary format for dynamic linking.
     */
    static compileToBinary: Metal.MTLFunctionOptions
}