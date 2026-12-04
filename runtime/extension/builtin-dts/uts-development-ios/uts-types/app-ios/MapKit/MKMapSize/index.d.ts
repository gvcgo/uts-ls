import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * Width and height information on a two-dimensional map projection.
 */
export class MKMapSize{
    /**
     * Creates a map size that represents an area on a two-dimensional projection of a map with the specified width and height.
     */
    constructor();
    /**
     * Creates a map size that represents an area on a two-dimensional projection of a map with the specified width and height.
     * @paramLabel width
     * @paramLabel height
     */
    constructor(width: Swift.Double, height: Swift.Double);
    /**
     * The width and height, in map points, of the world in a two-dimensional map projection.
     */
    static world: MapKit.MKMapSize
}