import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * A collection of multipolyline shapes, each consisting of one or more connected line segments. 
 */
export class MKMultiPolyline extends MapKit.MKShape{
    /**
     * Create a multipolyline object using the provided polylines.
     * @paramLabel _
     */
    constructor(param1: MapKit.MKPolyline[]);
    /**
     * An array containing the polyline objects that make up the multipolyline object.
     */
    polylines: MapKit.MKPolyline[]
    /**
     * Create a multipolyline object using the provided polylines.
     */
    constructor();
}