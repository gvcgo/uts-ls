import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Use this structure to specify the index values for a single tile. 
 */
export class MKTileOverlayPath{
    /**
     * Creates a new tile overlay path.
     */
    constructor();
    /**
     * Creates a new tile overlay path.
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     * @paramLabel contentScaleFactor
     */
    constructor(x: Swift.Int, y: Swift.Int, z: Swift.Int, contentScaleFactor: CoreGraphics.CGFloat);
}