import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * An overlay that covers an area of the map with tiles of bitmap images. 
 */
export class MKTileOverlay extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a tile overlay object using the specified tile-access template. 
     * @paramLabel urlTemplate
     */
    constructor(urlTemplate: Swift.String);
    /**
     * The size (in pixels) of your tile images.
     */
    tileSize: CoreFoundation.CGSize
    /**
     * A Boolean value that indicates the orientation of tile indexes along the y axis.
     */
    isGeometryFlipped: Swift.Bool
    /**
     * The minimum zoom level supported by the tiles of this overlay object.
     */
    minimumZ: Swift.Int
    /**
     * The maximum zoom level supported by the tiles of this overlay object.
     */
    maximumZ: Swift.Int
    /**
     * The template for generating tile image URLs. 
     */
    urlTemplate: Swift.String
    /**
     * A Boolean value that indicates whether the tile content is fully opaque.
     */
    canReplaceMapContent: Swift.Bool
    /**
     * Initializes and returns a tile overlay object using the specified tile-access template. 
     */
    constructor();
    /**
     * Returns the URL to use to access the specified tile. 
     * @paramLabel forTilePath
     */
    url(forTilePath: MapKit.MKTileOverlayPath): Foundation.URL;
    /**
     * Loads the specified tile asynchronously. 
     * @paramLabel at
     * @paramLabel result
     */
    loadTile(at: MapKit.MKTileOverlayPath, result: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Loads the specified tile asynchronously. 
     * @paramLabel at
     */
    loadTile(at: MapKit.MKTileOverlayPath): Foundation.Data;
}