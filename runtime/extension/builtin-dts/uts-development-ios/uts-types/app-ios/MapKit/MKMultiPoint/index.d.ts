import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that defines the common behavior shared by open and closed polygon overlays.  
 */
export class MKMultiPoint extends MapKit.MKShape{
    /**
     * Returns an array of map points associated with the shape.
     */
    points(): Swift.UnsafeMutablePointer<MapKit.MKMapPoint>;
    /**
     * The number of points associated with the shape.
     */
    pointCount: Swift.Int
    /**
     * Retrieves one or more points associated with the shape and converts them to coordinate values.
     * @paramLabel _
     * @paramLabel range
     */
    getCoordinates(param1: Swift.UnsafeMutablePointer<CoreLocation.CLLocationCoordinate2D>, range: Foundation._NSRange): void;
    /**
     * Translates a point index into a unit distance along the shape.
     * @paramLabel atPointIndex
     */
    location(atPointIndex: Swift.Int): CoreGraphics.CGFloat;
    constructor();
    /**
     * Translates a point index into a unit distance along the shape.
     * @paramLabel at
     */
    locations(at: Foundation.IndexSet): CoreGraphics.CGFloat[];
}