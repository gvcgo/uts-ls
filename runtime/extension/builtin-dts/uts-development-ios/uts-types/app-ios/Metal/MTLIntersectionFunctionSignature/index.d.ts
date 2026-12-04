import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Constants for specifying different types of custom intersection functions.
 */
export class MTLIntersectionFunctionSignature{
    /**
     * Returns a new signature description from a specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A flag indicating that function signature uses instancing.
     */
    static instancing: Metal.MTLIntersectionFunctionSignature
    /**
     * A flag indicating that function signature uses triangle data.
     */
    static triangleData: Metal.MTLIntersectionFunctionSignature
    /**
     * A flag indicating that function signature uses world space data.
     */
    static worldSpaceData: Metal.MTLIntersectionFunctionSignature
    static instanceMotion: Metal.MTLIntersectionFunctionSignature
    static primitiveMotion: Metal.MTLIntersectionFunctionSignature
    static extendedLimits: Metal.MTLIntersectionFunctionSignature
}