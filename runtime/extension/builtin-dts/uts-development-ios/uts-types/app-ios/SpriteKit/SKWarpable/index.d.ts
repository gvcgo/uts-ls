import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A protocol for objects that can be warped and animated by an 
. 
 */
export interface SKWarpable<SKWarpable> extends NSObjectProtocol{
    /**
     * The warp geometry used to define the distortion.
     */
    warpGeometry: SpriteKit.SKWarpGeometry
    /**
     * The maximum number of subdivision iterations used to generate the final vertices.
     */
    subdivisionLevels: Swift.Int
}