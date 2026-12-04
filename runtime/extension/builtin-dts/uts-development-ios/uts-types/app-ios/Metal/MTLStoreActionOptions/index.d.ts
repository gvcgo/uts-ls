import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options that modify a store action.
 */
export class MTLStoreActionOptions{
    /**
     * Creates a store action option from a raw integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option that stores data in a sample-position–agnostic representation.
     */
    static customSamplePositions: Metal.MTLStoreActionOptions
}