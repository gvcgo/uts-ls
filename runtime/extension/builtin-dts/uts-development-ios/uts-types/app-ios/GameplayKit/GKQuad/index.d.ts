import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * The definition of an axis-aligned rectangle addressed by the tree.
 */
export class GKQuad{
    constructor();
    /**
     * @paramLabel quadMin
     * @paramLabel quadMax
     */
    constructor(quadMin: Swift.SIMD2<Swift.Float>, quadMax: Swift.SIMD2<Swift.Float>);
}