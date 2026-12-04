import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * The minimal volume containing an object, used by the 
 method.
 */
export class MDLAxisAlignedBoundingBox{
    constructor();
    /**
     * @paramLabel maxBounds
     * @paramLabel minBounds
     */
    constructor(maxBounds: Swift.SIMD3<Swift.Float>, minBounds: Swift.SIMD3<Swift.Float>);
}