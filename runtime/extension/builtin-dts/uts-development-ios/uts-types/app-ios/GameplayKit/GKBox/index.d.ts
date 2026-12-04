import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * The definition of an axis-aligned rectangular bounding volume addressed by the tree.
 */
export class GKBox{
    constructor();
    /**
     * @paramLabel boxMin
     * @paramLabel boxMax
     */
    constructor(boxMin: Swift.SIMD3<Swift.Float>, boxMax: Swift.SIMD3<Swift.Float>);
}