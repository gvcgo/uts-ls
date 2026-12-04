import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * A collection of multiple closed polygon overlays.
 */
export class MKMultiPolygon extends MapKit.MKShape{
    /**
     * Create a multipolygon object using the provided polygons.
     * @paramLabel _
     */
    constructor(param1: MapKit.MKPolygon[]);
    /**
     * An array containing the polygons that make up the multipolygon object.
     */
    polygons: MapKit.MKPolygon[]
    /**
     * Create a multipolygon object using the provided polygons.
     */
    constructor();
}