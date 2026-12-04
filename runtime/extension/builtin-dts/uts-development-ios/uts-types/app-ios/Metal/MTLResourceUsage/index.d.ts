import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options that describe how a graphics or compute function uses an argument buffer’s resource.
 */
export class MTLResourceUsage{
    /**
     * Creates a set of resource options from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that enables reading from the resource.
     */
    static read: Metal.MTLResourceUsage
    /**
     * An option that enables writing to the resource.
     */
    static write: Metal.MTLResourceUsage
    /**
     * An option that enables sampling from the resource.
     */
    static sample: Metal.MTLResourceUsage
}