import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * The renderer for a tile overlay that handles the drawing of bitmap images on the map surface.   
 */
export class MKTileOverlayRenderer extends MapKit.MKOverlayRenderer{
    /**
     * Initializes and returns a tile renderer with the specified overlay object.
     * @paramLabel tileOverlay
     */
    constructor(tileOverlay: MapKit.MKTileOverlay);
    /**
     * Forces tiles to be reloaded and displayed. 
     */
    reloadData(): void;
    /**
     * Initializes and returns a tile renderer with the specified overlay object.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Initializes and returns a tile renderer with the specified overlay object.
     */
    constructor();
}