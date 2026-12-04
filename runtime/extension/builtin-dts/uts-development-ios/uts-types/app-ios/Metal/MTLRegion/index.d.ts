import * as Metal from 'Metal';

/**
 * The bounds for a subset of an object's elements.
 */
export class MTLRegion{
    /**
     * Initializes a new region with the specified origin and size.
     */
    constructor();
    /**
     * Initializes a new region with the specified origin and size.
     * @paramLabel origin
     * @paramLabel size
     */
    constructor(origin: Metal.MTLOrigin, size: Metal.MTLSize);
}