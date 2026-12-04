import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * The latitude, longitude, and course information reported by the system.
 */
export class CLLocation extends ObjectiveC.NSObject{
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     * @paramLabel latitude
     * @paramLabel longitude
     */
    constructor(latitude: Swift.Double, longitude: Swift.Double);
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     * @paramLabel coordinate
     * @paramLabel altitude
     * @paramLabel horizontalAccuracy
     * @paramLabel verticalAccuracy
     * @paramLabel timestamp
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double, horizontalAccuracy: Swift.Double, verticalAccuracy: Swift.Double, timestamp: Foundation.Date);
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     * @paramLabel coordinate
     * @paramLabel altitude
     * @paramLabel horizontalAccuracy
     * @paramLabel verticalAccuracy
     * @paramLabel course
     * @paramLabel speed
     * @paramLabel timestamp
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double, horizontalAccuracy: Swift.Double, verticalAccuracy: Swift.Double, course: Swift.Double, speed: Swift.Double, timestamp: Foundation.Date);
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     * @paramLabel coordinate
     * @paramLabel altitude
     * @paramLabel horizontalAccuracy
     * @paramLabel verticalAccuracy
     * @paramLabel course
     * @paramLabel courseAccuracy
     * @paramLabel speed
     * @paramLabel speedAccuracy
     * @paramLabel timestamp
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double, horizontalAccuracy: Swift.Double, verticalAccuracy: Swift.Double, course: Swift.Double, courseAccuracy: Swift.Double, speed: Swift.Double, speedAccuracy: Swift.Double, timestamp: Foundation.Date);
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     * @paramLabel coordinate
     * @paramLabel altitude
     * @paramLabel horizontalAccuracy
     * @paramLabel verticalAccuracy
     * @paramLabel course
     * @paramLabel courseAccuracy
     * @paramLabel speed
     * @paramLabel speedAccuracy
     * @paramLabel timestamp
     * @paramLabel sourceInfo
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, altitude: Swift.Double, horizontalAccuracy: Swift.Double, verticalAccuracy: Swift.Double, course: Swift.Double, courseAccuracy: Swift.Double, speed: Swift.Double, speedAccuracy: Swift.Double, timestamp: Foundation.Date, sourceInfo: CoreLocation.CLLocationSourceInformation);
    /**
     * The geographical coordinate information.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The altitude above mean sea level associated with a location, measured in meters.
     */
    altitude: Swift.Double
    /**
     * The altitude as a height above the World Geodetic System 1984 (WGS84) ellipsoid, measured in meters.
     */
    ellipsoidalAltitude: Swift.Double
    /**
     * The radius of uncertainty for the location, measured in meters.
     */
    horizontalAccuracy: Swift.Double
    /**
     * The validity of the altitude values, and their estimated uncertainty, measured in meters.
     */
    verticalAccuracy: Swift.Double
    /**
     * The direction in which the device is traveling, measured in degrees and relative to due north. 
     */
    course: Swift.Double
    /**
     * The accuracy of the course value, measured in degrees.
     */
    courseAccuracy: Swift.Double
    /**
     * The instantaneous speed of the device, measured in meters per second. 
     */
    speed: Swift.Double
    /**
     * The accuracy of the speed value, measured in meters per second.
     */
    speedAccuracy: Swift.Double
    /**
     * The time at which this location was determined.
     */
    timestamp: Foundation.Date
    /**
     * The logical floor of the building in which the user is located.
     */
    floor: CoreLocation.CLFloor
    /**
     * Information about the source that provides the location.
     */
    sourceInformation: CoreLocation.CLLocationSourceInformation
    /**
     * Returns the distance (measured in meters) from the current object’s location to the specified location.
     * @paramLabel from
     */
    distance(from: CoreLocation.CLLocation): Swift.Double;
    /**
     * Creates a location object with the specified coordinate, altitude, course, and accuracy information.
     */
    constructor();
}