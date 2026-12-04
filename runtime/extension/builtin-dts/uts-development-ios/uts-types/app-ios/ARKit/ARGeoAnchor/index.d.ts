export * from "./AltitudeSource"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';
import * as CoreLocation from 'CoreLocation';

/**
 * An anchor that identifies a geographic location using latitude, longitude, and altitude data. 
 */
export class ARGeoAnchor extends ARKit.ARAnchor{
    /**
     * The lattitude and longitude of the anchor’s geographic location.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * A record of the source from which an altitude came.
     */
    altitudeSource: ARKit.ARGeoAnchor.AltitudeSource
    /**
     * Initializes a named location anchor with the given coordinates and altitude.
     * @paramLabel name
     * @paramLabel coordinate
     * @paramLabel altitude
     */
    constructor(name: Swift.String, coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double);
    /**
     * Initializes a named location anchor with the given coordinates and altitude.
     * @paramLabel coordinate
     * @paramLabel altitude
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double);
    /**
     * Initializes a named location anchor with the given coordinates and altitude.
     * @paramLabel name
     * @paramLabel coordinate
     * @paramLabel altitude
     */
    constructor(name: Swift.String, coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double);
    /**
     * Vertical distance, in meters, between this anchor and sea level.
     */
    altitude: Swift.Double
}