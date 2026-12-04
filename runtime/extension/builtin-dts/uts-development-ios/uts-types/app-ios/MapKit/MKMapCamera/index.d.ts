import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * A virtual camera for defining the appearance of the map.  
 */
export class MKMapCamera extends ObjectiveC.NSObject{
    /**
     * The map coordinate at the center of the map view.
     */
    centerCoordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The distance from the center point of the map to the camera, measured in meters.
     */
    centerCoordinateDistance: Swift.Double
    /**
     * The heading of the camera (measured in degrees) relative to true north. 
     */
    heading: Swift.Double
    /**
     * The viewing angle of the camera, measured in degrees.
     */
    pitch: CoreGraphics.CGFloat
    /**
     * The altitude above the ground, measured in meters.
     */
    altitude: Swift.Double
    /**
     * Returns a new camera object using the specified map item, view size, and pitch.
     * @paramLabel lookingAtCenter
     * @paramLabel fromEyeCoordinate
     * @paramLabel eyeAltitude
     */
    constructor(lookingAtCenter: CoreLocation.CLLocationCoordinate2D, fromEyeCoordinate: CoreLocation.CLLocationCoordinate2D, eyeAltitude: Swift.Double);
    /**
     * Returns a new camera object using the specified map item, view size, and pitch.
     * @paramLabel lookingAtCenter
     * @paramLabel fromDistance
     * @paramLabel pitch
     * @paramLabel heading
     */
    constructor(lookingAtCenter: CoreLocation.CLLocationCoordinate2D, fromDistance: Swift.Double, pitch: CoreGraphics.CGFloat, heading: Swift.Double);
    /**
     * Returns a new camera object using the specified map item, view size, and pitch.
     * @paramLabel lookingAt
     * @paramLabel forViewSize
     * @paramLabel allowPitch
     */
    constructor(lookingAt: MapKit.MKMapItem, forViewSize: CoreFoundation.CGSize, allowPitch: Swift.Bool);
    /**
     * Returns a new camera object using the specified map item, view size, and pitch.
     */
    constructor();
}