import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Values used to specify a mask to permit or restrict writing to color channels of a color value. The values 
, 
, 
, and 
 select one color channel each, and they can be bitwise combined.
 */
export class MTLColorWriteMask{
    /**
     * Returns a new color write mask from a specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The red color channel is enabled.
     */
    static red: Metal.MTLColorWriteMask
    /**
     * The green color channel is enabled.
     */
    static green: Metal.MTLColorWriteMask
    /**
     * The blue color channel is enabled.
     */
    static blue: Metal.MTLColorWriteMask
    /**
     * The alpha color channel is enabled.
     */
    static alpha: Metal.MTLColorWriteMask
    /**
     * All color channels are enabled.
     */
    static all: Metal.MTLColorWriteMask
}