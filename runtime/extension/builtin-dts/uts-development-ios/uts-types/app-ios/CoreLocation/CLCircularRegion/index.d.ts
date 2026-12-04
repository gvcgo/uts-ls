import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * A circular geographic region, specified as a center point and radius.
 */
export class CLCircularRegion extends CoreLocation.CLRegion{
    /**
     * Initializes and returns a region object defining a circular geographic area.
     * @paramLabel center
     * @paramLabel radius
     * @paramLabel identifier
     */
    constructor(center: CoreLocation.CLLocationCoordinate2D, radius: Swift.Double, identifier: Swift.String);
    /**
     * The center point of the geographic area.
     */
    center: CoreLocation.CLLocationCoordinate2D
    /**
     * The radius (measured in meters) that defines the geographic area’s outer boundary.
     */
    radius: Swift.Double
    /**
     * Returns a Boolean value indicating whether the geographic area contains the specified coordinate.
     * @paramLabel _
     */
    contains(param1: CoreLocation.CLLocationCoordinate2D): Swift.Bool;
    /**
     * Initializes and returns a region object defining a circular geographic area.
     */
    constructor();
}