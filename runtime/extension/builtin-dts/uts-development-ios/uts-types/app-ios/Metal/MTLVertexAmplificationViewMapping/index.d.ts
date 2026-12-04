import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An offset applied to a render target index and viewport index.
 */
export class MTLVertexAmplificationViewMapping{
    /**
     * Initializes a new view mapping.
     */
    constructor();
    /**
     * Initializes a new view mapping.
     * @paramLabel viewportArrayIndexOffset
     * @paramLabel renderTargetArrayIndexOffset
     */
    constructor(viewportArrayIndexOffset: Swift.UInt32, renderTargetArrayIndexOffset: Swift.UInt32);
}