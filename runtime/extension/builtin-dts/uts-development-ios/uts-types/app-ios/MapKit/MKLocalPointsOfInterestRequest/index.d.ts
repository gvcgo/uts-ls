import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A structured request to use when searching for points of interest.
 */
export class MKLocalPointsOfInterestRequest extends ObjectiveC.NSObject{
    /**
     * Creates a points of interest search request based on existing region.
     * @paramLabel center
     * @paramLabel radius
     */
    constructor(center: CoreLocation.CLLocationCoordinate2D, radius: Swift.Double);
    /**
     * Creates a points of interest search request based on existing region.
     * @paramLabel coordinateRegion
     */
    constructor(coordinateRegion: MapKit.MKCoordinateRegion);
    /**
     * The center of the point of request as latitude and longitude.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The distance provided in meters or the longest distance derived from the center point to the region’s bounding box.
     */
    radius: Swift.Double
    /**
     * The region of the bounding box of the request provided or the derived bounding box of the circle created by the radius.
     */
    region: MapKit.MKCoordinateRegion
    /**
     * A filter that lists points of interest categories to include or exclude.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * The maximum distance respected for fetching points of interest from the center of the region.
     */
    static maxRadius: Swift.Double
}